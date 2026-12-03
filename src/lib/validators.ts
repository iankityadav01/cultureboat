import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please tell us your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address so we can reply."),
  phone: z.string().trim().max(24, "Phone number is too long.").optional().or(z.literal("")),
  brand: z
    .string()
    .trim()
    .min(2, "Please share your brand or label name.")
    .max(100, "Brand name must be 100 characters or fewer."),
  service: z
    .string()
    .trim()
    .min(2, "Please tell us what you need help with.")
    .max(120, "Service must be 120 characters or fewer."),
  description: z
    .string()
    .trim()
    .min(10, "Please add a short project note (at least 10 characters).")
    .max(1500, "Project description must be 1500 characters or fewer."),
  // Honeypot field — must stay empty for legitimate submissions
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export interface ContactApiResponse {
  ok: boolean;
  message: string;
  fieldErrors?: Partial<Record<keyof ContactFormInput, string>>;
}
