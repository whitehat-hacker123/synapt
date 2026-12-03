import type { Metadata } from "next";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact", description: "Tell us which task you want to automate." };

export default function ContactPage() {
  return (
    <div className="frame grid gap-12 py-16 sm:py-24 lg:grid-cols-2">
      <div>
        <h1 className="display">What work would you like to hand off?</h1>
        <p className="lead mt-6 max-w-md">
          Tell us how you handle it today, and we will work out together what to automate and where a person should check.
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
