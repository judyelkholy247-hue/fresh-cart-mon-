"use server";

export async function getRelatedProducts(categId: string) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${categId}`);
    const payload = await res.json();
    
    return payload.data || []; 
  } catch (error) {
    console.error("Fetch related products error:", error);
    return [];
  }
}