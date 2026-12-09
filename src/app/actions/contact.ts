'use server';

import { isValidLocale, DEFAULT_LOCALE } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { createContactSchema } from '@/lib/validation/contactSchema';

export interface ContactActionResult {
  ok: boolean;
  fieldErrors?: Partial<Record<'name' | 'contact' | 'message', string>>;
  message?: string;
}

/**
 * Demo Server Action stub for the Ward 12 Listening Desk form.
 * Validates input server-side using the same localized Zod schema as the client.
 * Ready to connect to an email service (e.g. Resend) or database table when moving to production.
 */
export async function submitContactNote(
  localeInput: string,
  payload: {
    name: string;
    lane: string;
    contact: string;
    topic: string;
    message: string;
  },
): Promise<ContactActionResult> {
  const locale = isValidLocale(localeInput) ? localeInput : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const schema = createContactSchema(dict.contact.form.errors);

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;
    return {
      ok: false,
      fieldErrors: {
        name: flattened.name?.[0],
        contact: flattened.contact?.[0],
        message: flattened.message?.[0],
      },
    };
  }

  return {
    ok: true,
    message: dict.contact.form.successMessage,
  };
}
