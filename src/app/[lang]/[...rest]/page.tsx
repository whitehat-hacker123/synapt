import { notFound } from "next/navigation";

// Unknown addresses show the not-found page in the visitor's language.
export const instant = false;

export default function UnknownPage() {
  notFound();
}
