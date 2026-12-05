import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Please keep your name under 120 characters."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(160, "Please keep the company name under 160 characters."),
  designation: z
    .string()
    .trim()
    .max(120, "Please keep your designation under 120 characters.")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your business email.")
    .email("Please enter a valid email address.")
    .max(180, "Please keep your email under 180 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid mobile number.")
    .max(24, "Please enter a valid mobile number.")
    .regex(/^[+()\d\s-]{7,24}$/, "Please enter a valid mobile number."),
  service: z.string().trim().min(1, "Please select a service interest."),
  objective: z.string().trim().min(1, "Please select a campaign objective."),
  budget: z
    .string()
    .trim()
    .max(80, "Please keep the budget note under 80 characters.")
    .optional()
    .or(z.literal("")),
  location: z
    .string()
    .trim()
    .max(140, "Please keep the location under 140 characters.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more — at least 20 characters.")
    .max(3000, "Please keep your message under 3000 characters."),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy policy to continue." }),
  }),
  /** Honeypot: must remain empty. */
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const leadStatuses = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Converted",
  "Closed",
] as const;

export type LeadStatus = (typeof leadStatuses)[number];

export type Lead = EnquiryInput & {
  id: string;
  createdAt: string;
  status: LeadStatus;
  source: string;
  notified: boolean;
  storedIn: "file" | "supabase" | "ephemeral";
};
