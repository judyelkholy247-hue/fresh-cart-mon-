
export interface Category {
  _id: string;
  name: string;
  slug?: string;
  image?: string;
}

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  imageCover: string;
  category: Category;
  ratingsAverage?: number;
}



export async function getAllProducts(): Promise<Product[]> {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/products",
      { cache: "no-store" }
    );

    if (!res.ok) throw new Error("Failed to fetch products");

    const data = await res.json();
    return data.data as Product[];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProductsBySubCategory(
  id: string
): Promise<Product[]> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?subcategory=${id}`,
      { cache: "no-store" }
    );

    if (!res.ok) return [];

    const data = await res.json();
    return data.data as Product[];
  } catch (error) {
    console.error("Error fetching products by subcategory:", error);
    return [];
  }
}
