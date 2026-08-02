import { redirect } from "next/navigation";

// Card ordering now lives inside the dashboard (which enforces auth and carries
// the account context). Public CTAs still point here, so this forwards on; the
// dashboard layout bounces signed-out visitors to /login.
export default function CheckoutRedirect() {
  redirect("/dashboard/order-cards");
}
