'use server';
import { getMyToken } from "@/utilities/getMyToken";

export async function removeFromWishlist(productId: string) {
  const token = await getMyToken(); 
  if (!token) throw new Error("You must be logged in first");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, { 
    method: "DELETE",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  const payload = await res.json(); 
  return payload;
}