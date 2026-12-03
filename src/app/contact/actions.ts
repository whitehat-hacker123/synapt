"use server";

import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(50, "Names can be up to 50 characters."),
  email: z.email("Please use the format name@company.com."),
  company: z.string().trim().min(1, "Please enter your company name.").max(80, "Company names can be up to 80 characters."),
  message: z.string().trim().min(10, "Describe the task in at least 10 characters.").max(1000, "Up to 1,000 characters allowed."),
});

type Field = keyof z.infer<typeof schema>;

export type ContactState = {
  ok: boolean;
  values: Partial<Record<Field, string>>;
  errors: Partial<Record<Field, string>>;
};

/** Demo only: validates the input without storing or sending it. */
export async function submitContact(_: ContactState, formData: FormData): Promise<ContactState> {
  const text = (key: Field) => String(formData.get(key) ?? "");
  const values = { name: text("name"), email: text("email").trim(), company: text("company"), message: text("message") };
  const result = schema.safeParse(values);
  if (result.success) return { ok: true, values: {}, errors: {} };

  const errors: ContactState["errors"] = {};
  for (const issue of result.error.issues) {
    errors[issue.path[0] as Field] ??= issue.message;
  }
  return { ok: false, values, errors };
}
