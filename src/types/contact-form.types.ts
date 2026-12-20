
import type { ContactSchema } from "@/schemas/contact-form.schema";

export interface ContactResponse {
  message?: string;
  error?: string;
}

export type ContactData = ContactSchema;
