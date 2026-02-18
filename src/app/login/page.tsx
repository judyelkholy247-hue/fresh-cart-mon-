"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { useRouter } from "next/navigation"; 
import { Field, FieldLabel, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signIn } from "next-auth/react";
import { loginSchema, loginSchemaType } from "@/schema/login.schema"; 

export default function LoginPage() {
  const router = useRouter(); 

  const { handleSubmit, control, formState: { isSubmitting } } = useForm<loginSchemaType>({ 
    resolver: zodResolver(loginSchema), 
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  async function handleLogin(values: loginSchemaType) {
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false, 
    });

    if (res?.ok) {
      toast.success("You logged in successfully");
      router.push("/");
      router.refresh(); 
    } else {
      const errorMsg = res?.status === 401
        ? "Invalid email or password" 
        : "Something went wrong. Please check your connection.";

      toast.error(errorMsg);
    }
  }
  const fields = [
    { name: "email", label: "Email :", type: "email" },
    { name: "password", label: "Password :", type: "password" },
  ] as const;

  return (
    <div className="w-[90%] md:w-[40%] mx-auto my-10">
      <Toaster richColors position="top-center" /> 
      <h2 className="text-2xl font-bold text-center mb-6 text-emerald-600">Login Now!</h2>

      <form onSubmit={handleSubmit(handleLogin)} className="space-y-6">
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
                    autoComplete="current-password"
                    disabled={isSubmitting} 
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
          type="submit"
          disabled={isSubmitting}
          className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-bold rounded-xl shadow-lg transition-all disabled:opacity-50"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
}