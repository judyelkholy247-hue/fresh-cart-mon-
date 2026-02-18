import { Product } from "@/Types/product.type";

export async function getProductDetails(id: string): Promise<Product | null> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      console.warn(`Product not found: ${id}, status: ${res.status}`);
      return null;
    }

    const { data } = await res.json();
    return data as Product;
  } catch (err) {
    console.error("Error fetching product:", err);
    return null;
  }
}
