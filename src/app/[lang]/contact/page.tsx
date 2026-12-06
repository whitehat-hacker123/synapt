import type { Metadata } from "next";
import { ContactForm } from "./contact-form";
import { getDict, pageMetadata } from "@/i18n/server";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("contact");

export default async function ContactPage() {
  const t = (await getDict()).contact;
  return (
    <div className="frame grid gap-12 py-16 sm:py-24 lg:grid-cols-2">
      <div>
        <h1 className="display">{t.title}</h1>
        <p className="lead mt-6 max-w-md">
          {t.body}
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
