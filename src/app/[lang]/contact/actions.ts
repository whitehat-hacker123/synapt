"use server";

import { z } from "zod";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import type { Dictionary } from "@/i18n/en";

const schemaFor = (e: Dictionary["contact"]["errors"]) =>
  z.object({
    name: z.string().trim().min(1, e.name).max(50, e.nameMax),
    email: z.email(e.email),
    company: z.string().trim().min(1, e.company).max(80, e.companyMax),
    message: z.string().trim().min(10, e.message).max(1000, e.messageMax),
  });

type Field = keyof z.infer<ReturnType<typeof schemaFor>>;

export type ContactState = {
  ok: boolean;
  values: Partial<Record<Field, string>>;
  errors: Partial<Record<Field, string>>;
};

/** Demo only: validates the input without storing or sending it. */
export async function submitContact(_: ContactState, formData: FormData): Promise<ContactState> {
  const text = (key: Field) => String(formData.get(key) ?? "");
  const values = { name: text("name"), email: text("email").trim(), company: text("company"), message: text("message") };
  const lang = String(formData.get("lang"));
  const result = schemaFor(dictionaries[hasLocale(lang) ? lang : defaultLocale].contact.errors).safeParse(values);
  if (result.success) return { ok: true, values: {}, errors: {} };

  const errors: ContactState["errors"] = {};
  for (const issue of result.error.issues) {
    errors[issue.path[0] as Field] ??= issue.message;
  }
  return { ok: false, values, errors };
}
