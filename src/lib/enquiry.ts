import { z } from "zod";

export const MAX_GUESTS = 25;

export function todayISO() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export const enquirySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name.").max(100),
    email: z.email("Please enter a valid email address."),
    checkIn: z.iso.date(),
    checkOut: z.iso.date(),
    guests: z.number().int().min(1).max(MAX_GUESTS),
    message: z.string().trim().max(2000).default(""),
    website: z.string().max(0).optional(),
  })
  .refine((value) => value.checkIn >= todayISO(), {
    message: "Check-in cannot be in the past.",
    path: ["checkIn"],
  })
  .refine((value) => value.checkOut > value.checkIn, {
    message: "Check-out must be after check-in.",
    path: ["checkOut"],
  });

export type Enquiry = z.infer<typeof enquirySchema>;
