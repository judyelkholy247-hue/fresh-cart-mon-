'use server';
import { getMyToken } from "@/utilities/getMyToken";

export async function updateCartItem(id: string, count: number) {
  const token = await getMyToken();
  if (!token) throw new Error("You must be logged in first");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
    method: "PUT",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ count }),
  });

  const payload = await res.json();
  return payload;
}