import { inCategory, getCategorySubCategories } from "@/api/Categories.api";
import { getAllProducts } from "@/api/allProduct";
import { Category, Subcategory, Product } from "@/Types/product.type";
import SingleProduct from "@/app/_component/SingleProduct/SingleProduct";

export default async function CategoryDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [category, subCategories, allProducts] = await Promise.all([
    inCategory(id),
    getCategorySubCategories(id),
    getAllProducts() as Promise<Product[]> 
  ]);

  if (!category) return <div className="py-20 text-center font-bold">Category not found</div>;

  const categoryProducts = allProducts.filter((p: Product) => p.category?._id === id);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-16 text-center">
        <h1 className="font-black text-gray-500 uppercase mb-6">
          {category.name}
        </h1>

      </div>

      <div className="flex flex-wrap -mx-2">
        {categoryProducts.length > 0 ? (
          categoryProducts.map((prod: Product) => (
            <div key={prod._id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 p-2">
              <SingleProduct product={prod} />
            </div>
          ))
        ) : (
          <div className="w-full text-center py-20 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
            <p className="text-gray-400 text-lg italic">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}