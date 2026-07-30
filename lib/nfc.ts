/**
 * Web NFC helpers.
 *
 * Web NFC exists only in Chromium on Android and only in a secure context. It
 * is not behind a flag on other browsers — it simply does not exist — so every
 * entry point here reports *why* it is unavailable rather than failing blankly.
 */

export type NfcSupport =
  | { supported: true }
  | { supported: false; reason: string };

// Minimal shape of the parts of the spec we use. TypeScript's DOM lib does not
// ship Web NFC types.
type NDEFWriteOptions = { overwrite?: boolean; signal?: AbortSignal };
type NDEFRecordInit = { recordType: string; data?: unknown; id?: string };
interface NDEFReaderLike {
  write(
    message: { records: NDEFRecordInit[] },
    options?: NDEFWriteOptions
  ): Promise<void>;
  scan(options?: { signal?: AbortSignal }): Promise<void>;
  onreading: ((event: NDEFReadingEventLike) => void) | null;
  onreadingerror: ((event: Event) => void) | null;
}
export type NDEFReadingEventLike = {
  serialNumber: string;
  message: { records: { recordType: string; data?: DataView }[] };
};

function getReader(): NDEFReaderLike | null {
  const ctor = (globalThis as Record<string, unknown>).NDEFReader as
    | (new () => NDEFReaderLike)
    | undefined;
  return ctor ? new ctor() : null;
}

export function checkNfcSupport(): NfcSupport {
  if (typeof window === "undefined") {
    return { supported: false, reason: "Not available during server rendering." };
  }
  if (!("NDEFReader" in window)) {
    return {
      supported: false,
      reason:
        "This browser can't write NFC tags. Web NFC works in Chrome on Android.",
    };
  }
  if (!window.isSecureContext) {
    return {
      supported: false,
      reason: "NFC needs a secure connection. Open this page over HTTPS.",
    };
  }
  return { supported: true };
}

/** Maps the spec's DOMException names onto something a person can act on. */
function describeNfcError(error: unknown): string {
  const name = (error as { name?: string })?.name;
  switch (name) {
    case "NotAllowedError":
      return "NFC permission was denied. Allow it in your browser's site settings and try again.";
    case "NotSupportedError":
      return "This device has no NFC hardware, or it's switched off in system settings.";
    case "NotReadableError":
      return "Couldn't reach the NFC hardware. Check that NFC is enabled, then try again.";
    case "NetworkError":
      return "The tag moved out of range before writing finished. Hold it still against the phone.";
    case "AbortError":
      return "Cancelled.";
    default:
      return (error as { message?: string })?.message || "Writing to the tag failed.";
  }
}

/**
 * Writes a URL to whichever tag is presented next.
 *
 * Must be called from a user gesture — Chrome rejects the permission prompt
 * otherwise. Resolves once the tag has been written; rejects with a readable
 * message on every failure path.
 */
export async function writeUrlToTag(
  url: string,
  signal?: AbortSignal
): Promise<void> {
  const support = checkNfcSupport();
  if (!support.supported) throw new Error(support.reason);

  const reader = getReader();
  if (!reader) throw new Error("NFC is unavailable on this device.");

  try {
    await reader.write({ records: [{ recordType: "url", data: url }] }, { signal });
  } catch (error) {
    throw new Error(describeNfcError(error));
  }
}

/**
 * Starts scanning and invokes onRead for each tag. Returns a stop function.
 * Scanning continues until the signal aborts, so callers must clean it up.
 */
export async function scanTags(
  onRead: (event: NDEFReadingEventLike) => void,
  onError: (message: string) => void,
  signal?: AbortSignal
): Promise<void> {
  const support = checkNfcSupport();
  if (!support.supported) throw new Error(support.reason);

  const reader = getReader();
  if (!reader) throw new Error("NFC is unavailable on this device.");

  try {
    await reader.scan({ signal });
    reader.onreading = onRead;
    reader.onreadingerror = () =>
      onError("Couldn't read that tag. It may be empty or an unsupported type.");
  } catch (error) {
    throw new Error(describeNfcError(error));
  }
}

/** Pulls the first URL record out of a scanned tag, if there is one. */
export function firstUrlFrom(event: NDEFReadingEventLike): string | null {
  for (const record of event.message.records) {
    if (record.recordType === "url" && record.data) {
      return new TextDecoder().decode(record.data);
    }
  }
  return null;
}
