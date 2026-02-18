"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, registerSchemaType } from "@/schema/register.schema"; 
import axios, { AxiosError } from "axios"; 
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { useRouter } from "next/navigation"; 
import { Field, FieldLabel, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter(); 

  const { handleSubmit, control, formState: { isSubmitting } } = useForm<registerSchemaType>({ 
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: { name: "", email: "", password: "", rePassword: "", phone: "" },
  });

  const fields = [
    { name: "name", label: "Name :", type: "text" },
    { name: "email", label: "Email :", type: "email" },
    { name: "password", label: "Password :", type: "password" },
    { name: "rePassword", label: "Confirm Password :", type: "password" },
    { name: "phone", label: "Phone :", type: "text" },
  ] as const;

  async function handleRegister(values: registerSchemaType) {
    try {
      const res = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", values);

      if (res.data.message.toLowerCase() === "success") {
        toast.success("Account created successfully! Redirecting to login...");
        setTimeout(() => {
          router.push("/login"); 
        }, 1500);
      }
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      const serverMessage = error.response?.data?.message || "";

      // التعديل المهم هنا: لو الأكونت متكرر (موجود قبل كدة)
      if (serverMessage.includes("already exists") || serverMessage.includes("fail") && serverMessage.includes("account")) {
        toast.info("Account already exists. Taking you to Login page...");
        setTimeout(() => {
          router.push("/login"); // وديه للـ login طالما هو مسجل أصلاً
        }, 2000);
      } else {
        // أي خطأ تاني (زي مشكلة في النت مثلاً)
        toast.error(serverMessage || "Registration failed. Please try again.");
      }
    }
  }

  return (
    <div className="w-[90%] md:w-[40%] mx-auto my-10">
      <Toaster richColors position="top-center" /> 
      <h2 className="text-2xl font-bold text-center mb-6 text-emerald-600">Register Now!</h2>

      <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
        <FieldGroup>
          {fields.map((field) => (
            <Controller
              key={field.name}
              name={field.name} 
              control={control}
              render={({ field: controllerField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>{field.label}</FieldLabel>
                  <Input
                    {...controllerField}
                    type={field.type}
                    autoComplete="off"
                    disabled={isSubmitting}
                    className="focus:border-emerald-500"
                  />
                  {fieldState.invalid && (
                    <FieldError>{fieldState.error?.message}</FieldError>
                  )}
                </Field>
              )}
            />
          ))}
        </FieldGroup>

        <Button
          disabled={isSubmitting}
          type="submit"
          className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg transition-all"
        >
          {isSubmitting ? "Processing..." : "Register"}
        </Button>

        <div className="text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-emerald-600 font-bold hover:underline">
            Login Now
          </Link>
        </div>
      </form>
    </div>
  );
}