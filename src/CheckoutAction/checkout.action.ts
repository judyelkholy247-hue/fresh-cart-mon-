
import { CheckoutSchemaType } from '@/schema/checkout.schema';
import { getMyToken } from "@/utilities/getMyToken";

export async function checkPayment(cartId: string, url: string, formValues: CheckoutSchemaType) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("You should be logged in first to complete payment");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      shippingAddress: formValues,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to create checkout session");
  }

  const payload = await res.json();
  return payload;
}
