import z from "zod"

export const registerSchema = z.object({
    name: z.string().min(2, "min length is 2 characters").max(15, "max characters is 15"),
    email: z.string().email("invalid email address").min(1, "this field can't be empty"),
    password: z.string().min(6, "at least 6 characters"),
    rePassword: z.string().min(1, "this field can't be empty"),
    phone: z.string().regex(/^01[0125][0-9]{8}$/, "must be egyptian number")
}).refine((obj) => {
    return obj.password === obj.rePassword
}, {
    message: "password and repassword not matched",
    path: ["rePassword"]
})

export type registerSchemaType = z.infer<typeof registerSchema>