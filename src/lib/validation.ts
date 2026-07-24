import { z } from "zod";

/**
 * Enquiry validation schema.
 *
 * Defined once and imported by both the client form (react-hook-form resolver)
 * and the API route (server-side re-validation), so the rules can never drift
 * between the two (Spec §6.1).
 */
export const enquirySchema = z.object({
  names: z
    .string()
    .trim()
    .min(2, "Please enter the couple's names.")
    .max(120, "That's a little long — please shorten it."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  mobile: z
    .string()
    .trim()
    .min(7, "Please enter a valid mobile number.")
    .max(24, "Please enter a valid mobile number.")
    .regex(/^[+()\d\s-]+$/, "Please enter a valid mobile number."),
  eventDate: z
    .string()
    .trim()
    .min(1, "Please choose your wedding or event date."),
  venue: z
    .string()
    .trim()
    .min(2, "Please tell us your venue.")
    .max(160, "That's a little long — please shorten it."),
  packageRequired: z.string().trim().min(1, "Please select a package."),
  message: z
    .string()
    .trim()
    .max(2000, "Please keep your message under 2000 characters.")
    .optional()
    .or(z.literal("")),
  // Honeypot: real people never fill this in. Must be empty.
  company: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const enquiryDefaultValues: EnquiryFormValues = {
  names: "",
  email: "",
  mobile: "",
  eventDate: "",
  venue: "",
  packageRequired: "",
  message: "",
  company: "",
};
