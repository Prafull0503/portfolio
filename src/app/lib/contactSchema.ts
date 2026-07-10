import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  email: z.string().trim().min(1, "Please enter your email.").email("Enter a valid email address."),
  message: z.string().trim().min(10, "Message should be at least 10 characters."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
