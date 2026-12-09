import { z } from 'zod';
import type { ContactTopicValue, Dictionary } from '@/i18n/types';

export const CONTACT_TOPIC_VALUES: readonly [ContactTopicValue, ...ContactTopicValue[]] = [
  'Community Suggestion',
  'Local Issue Report',
  'Volunteer Together',
  'General Note',
];

const EMAIL_OR_PHONE_REGEX = /(^[^\s@]+@[^\s@]+\.[^\s@]+$)|(\d{6,})/;

export function createContactSchema(errors: Dictionary['contact']['form']['errors']) {
  return z.object({
    name: z.string().trim().min(1, errors.nameRequired),
    lane: z.string().trim().max(120).optional().default(''),
    contact: z
      .string()
      .trim()
      .min(1, errors.contactInvalid)
      .refine((value) => EMAIL_OR_PHONE_REGEX.test(value.replace(/[\s\-()]/g, '')), {
        message: errors.contactInvalid,
      }),
    topic: z.enum(CONTACT_TOPIC_VALUES),
    message: z.string().trim().min(10, errors.messageMin),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
