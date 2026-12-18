
import { z } from "zod";

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(80, "Name is too long"),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(254, "Email is too long"),

  company: z
    .string()
    .trim()
    .max(100, "Company name is too long")
    .optional()
    .default(""),

  message: z
    .string()
    .trim()
    .max(1000, "Message is too long")
    .optional()
    .default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;
