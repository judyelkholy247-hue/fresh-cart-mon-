import { Category, Subcategory } from "@/Types/product.type";

export async function getAllCategories(): Promise<Category[]> {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/categories",
      { cache: "no-store" }
    );

    if (!res.ok) return [];

    const payload = await res.json();
    return payload.data as Category[];
  } catch (error) {
    return [];
  }
}

export async function inCategory(
  id: string
): Promise<Category | null> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
      { cache: "no-store" }
    );

    if (!res.ok) return null;

    const payload = await res.json();
    return payload.data as Category;
  } catch (error) {
    return null;
  }
}

export async function getCategorySubCategories(
  id: string
): Promise<Subcategory[]> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`,
      { cache: "no-store" }
    );

    if (!res.ok) return [];

    const payload = await res.json();
    return payload.data as Subcategory[];
  } catch (error) {
    return [];
  }
}
