import { getSpecificBrand } from "@/api/brand.api";
import { getAllProducts } from "@/api/allProduct";
import { Brand, Product } from "@/Types/product.type";
import SingleProduct from "@/app/_component/SingleProduct/SingleProduct";

export default async function BrandDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [brand, allProducts] = await Promise.all([
    getSpecificBrand(id),
    getAllProducts() as Promise<Product[]>
  ]);

  if (!brand) return <div className="py-20 text-center font-bold">Brand not found</div>;


  const brandProducts = allProducts.filter((p: Product) => p.brand?._id === id);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-16 text-center">
        <div className="bg-white inline-block p-6 rounded-3xl border border-gray-50 shadow-sm mb-6">
            <img src={brand.image} alt={brand.name} className="h-20 w-auto object-contain" />
        </div>
        <h1 className="text-md font-black text-gray-500 uppercase ">
          Products by {brand.name}
        </h1>
      </div>
      <div className="flex flex-wrap -mx-2">
        {brandProducts.length > 0 ? (
          brandProducts.map((prod: Product) => (
            <div key={prod._id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 p-2">
              <SingleProduct product={prod} />
            </div>
          ))
        ) : (
          <div className="w-full text-center py-20 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
            <p className="text-gray-400 text-lg italic">No products currently available for this brand.</p>
          </div>
        )}
      </div>
    </div>
  );
}