import z from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .min(1, "this field can't be empty")
        .email("invalid email address"),
    password: z
        .string()
        .min(1, "this field can't be empty")
        .min(6, "at least 6 characters"),
});

export type loginSchemaType = z.infer<typeof loginSchema>;