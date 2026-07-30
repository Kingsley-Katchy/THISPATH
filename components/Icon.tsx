"use client";

// Uses the iconify-icon web component (already a dependency) instead of a
// hand-rolled fetch per icon. That version re-requested every icon on every
// mount with no cache, injected the remote response via innerHTML, and left a
// blank box until the response landed. The web component batches requests,
// caches them in localStorage, and renders synchronously on repeat views.
import "iconify-icon";

interface IconProps {
  icon: string;
  className?: string;
  width?: number | string;
  height?: number | string;
  /** Set when the icon is the only content of a control and carries meaning. */
  label?: string;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "iconify-icon": {
        icon: string;
        width?: number | string;
        height?: number | string;
        class?: string;
        noobserver?: boolean;
      } & React.HTMLAttributes<HTMLElement>;
    }
  }
}

export default function Icon({
  icon,
  className = "",
  width = 24,
  height = 24,
  label,
}: IconProps) {
  return (
    <iconify-icon
      icon={icon}
      width={width}
      height={height}
      // Reserving the box up front keeps the icon from shifting layout when it
      // resolves (CLS).
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
        display: "inline-flex",
        flexShrink: 0,
      }}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
