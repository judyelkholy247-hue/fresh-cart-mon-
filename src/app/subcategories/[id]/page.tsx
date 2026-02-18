import { inCategory } from "@/api/Categories.api";
import { getProductsBySubCategory } from "@/api/allProduct";
import SingleProduct from "@/app/_component/SingleProduct/SingleProduct";
import { Product } from "@/api/allProduct";

export default async function SubCategoryDetails({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;

  const subCategory = await inCategory(id);
  const products = await getProductsBySubCategory(id);

  if (!subCategory) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500 font-bold">
        Sub-Category not found!
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-12 border-b pb-6">
        <h1 className="text-4xl font-extrabold text-gray-900 uppercase tracking-tight">
          {subCategory.name}
        </h1>
        <p className="text-emerald-600 font-medium mt-2">
          Browsing products in this specific section
        </p>
      </div>

      <div className="flex flex-wrap -mx-2">
        {products.length > 0 ? (
          products.map((prod: Product) => (
            <div
              key={prod._id}
              className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 p-2"
            >
              <SingleProduct product={prod} />
            </div>
          ))
        ) : (
          <div className="w-full text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 italic text-lg font-medium">
              No specific products found for this sub-category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
