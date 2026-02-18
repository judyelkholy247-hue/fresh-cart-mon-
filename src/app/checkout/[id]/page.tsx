"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useParams } from "next/navigation";
import { Toaster, toast } from "sonner";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { checkoutSchema, CheckoutSchemaType } from "@/schema/checkout.schema";
import { checkPayment } from "@/CheckoutAction/checkout.action";

export default function Checkout() {
  const router = useRouter();
  const params = useParams();
  const cartId = params!.id as string;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutSchemaType>({
    defaultValues: {
      Details: "",
      email: "",
      contactPhone: "",
    },
    resolver: zodResolver(checkoutSchema),
  });

  async function handleCheckout(values: CheckoutSchemaType) {
    if (!cartId) {
      toast.error("Cart ID is missing!");
      return;
    }

    try {
      const res = await checkPayment(cartId, "http://localhost:3000/", values);
      if (res.status === "success" && res.session?.url) {
        router.push(res.session.url);
      } else {
        toast.error("Payment session could not be created.");
      }
    } catch (error) {
  
      const errorMessage = error instanceof Error ? error.message : "Something went wrong.";
      toast.error(errorMessage);
    }
  }

  return (
    <div className="w-[90%] lg:w-[45%] mx-auto my-12 p-10 bg-white border border-gray-100 shadow-2xl rounded-[2rem]">
      <Toaster richColors position="top-center" />
      <div className="mb-10">
        <h2 className="text-3xl font-black text-gray-900 border-l-4 border-emerald-500 pl-4">
          Shipping Information
        </h2>
        <p className="text-gray-500 mt-2 ml-5">Please fill in your details to complete the order.</p>
      </div>

      <form onSubmit={handleSubmit(handleCheckout)} className="space-y-6">
        <div className="space-y-5">
          <Controller
            name="Details"
            control={control}
            render={({ field }) => (
              <Field className="flex flex-col gap-2">
                <FieldLabel className="font-bold text-gray-700 ml-1">Full Address Details</FieldLabel>
                <Input
                  {...field}
                  className={`h-12 rounded-xl border-2 focus:ring-emerald-500 ${
                    errors.Details ? "border-red-500" : "border-gray-100"
                  }`}
                />
                {errors.Details && (
                  <p className="text-red-500 text-xs font-medium ml-1">{errors.Details.message}</p>
                )}
              </Field>
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Field className="flex flex-col gap-2">
                <FieldLabel className="font-bold text-gray-700 ml-1">Email Address</FieldLabel>
                <Input
                  {...field}
                  type="email"
                  className={`h-12 rounded-xl border-2 focus:ring-emerald-500 ${
                    errors.email ? "border-red-500" : "border-gray-100"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs font-medium ml-1">{errors.email.message}</p>
                )}
              </Field>
            )}
          />

          <Controller
            name="contactPhone"
            control={control}
            render={({ field }) => (
              <Field className="flex flex-col gap-2">
                <FieldLabel className="font-bold text-gray-700 ml-1">Phone Number</FieldLabel>
                <Input
                  {...field}
                  type="tel"
                  className={`h-12 rounded-xl border-2 focus:ring-emerald-500 ${
                    errors.contactPhone ? "border-red-500" : "border-gray-100"
                  }`}
                />
                {errors.contactPhone && (
                  <p className="text-red-500 text-xs font-medium ml-1">{errors.contactPhone.message}</p>
                )}
              </Field>
            )}
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-extrabold rounded-2xl shadow-lg transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-4"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
              Processing...
            </div>
          ) : (
            "Confirm & Pay Now"
          )}
        </Button>
      </form>
    </div>
  );
}