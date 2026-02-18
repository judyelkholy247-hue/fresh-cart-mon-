'use server';
import { getMyToken } from "@/utilities/getMyToken";

export async function addToWishlist(productId: string) {
  const token = await getMyToken();
  if (!token) throw new Error("You must be logged in first");

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", { 
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId: productId,
    }),
  });

  const payload = await res.json(); 
  return payload;
}