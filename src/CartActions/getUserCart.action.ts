'use server';
import { getMyToken } from "@/utilities/getMyToken";
export async function getUserCart() {
  try {
    const token = await getMyToken(); 
    if (!token) return { status: "error", message: "No token found" };

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", { 
      method: "GET",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      cache: "no-store", 
      next: { revalidate: 0 } 
    });

    if (!res.ok) {
      if (res.status === 404) {
         return { status: "success", numOfCartItems: 0, data: { products: [], totalCartPrice: 0 } };
      }
      return { status: "error", message: "Failed to fetch cart data" };
    }

    const payload = await res.json();
    return payload;
  } catch (error) {
    return { status: "error", message: "Network error" };
  }
}