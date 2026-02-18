import { Brand } from "@/Types/product.type";

export async function getAllBrands(): Promise<Brand[]> {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands", {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const payload = await res.json();
    return payload.data as Brand[];
  } catch (error) {
    return [];
  }
}

export async function getSpecificBrand(id: string): Promise<Brand | null> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const payload = await res.json();
    return payload.data as Brand;
  } catch (error) {
    return null;
  }
}