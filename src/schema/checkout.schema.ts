import { z } from "zod";

export const checkoutSchema = z.object({
  Details: z.string().min(1, "This field can't be empty"),
  email: z.string().email("Must be a valid email"),
  contactPhone: z
    .string()
    .min(1, "This field can't be empty")
    .regex(/^01[0125][0-9]{8}$/, "Must be a valid Egyptian number"),
});

export type CheckoutSchemaType = z.infer<typeof checkoutSchema>;
