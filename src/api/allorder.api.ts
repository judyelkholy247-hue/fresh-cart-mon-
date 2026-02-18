import { getMyToken } from "@/utilities/getMyToken";

export async function getAllOrders(userId: string) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Unauthorized! Please login again.");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`, {
    method: "GET",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch orders");
  }

  return await res.json();
}