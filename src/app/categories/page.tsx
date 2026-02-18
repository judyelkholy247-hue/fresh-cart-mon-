import { getAllCategories } from "@/api/Categories.api";
import { Category } from "@/Types/product.type";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <div className="container w-[90%] mx-auto my-12">
     <h1 className="text-2xl font-black text-gray-600 mb-12 text-center ">
        Categories
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {categories.map((cat: Category) => (
          <Link key={cat._id} href={`/categories/${cat._id}`} className="block group">
            <Card className="overflow-hidden border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-[2rem]">
              <div className="h-64 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-6 text-center">
                <h2 className="text-md  text-gray-800 group-hover:text-emerald-600 ">
                  {cat.name}
                </h2>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}