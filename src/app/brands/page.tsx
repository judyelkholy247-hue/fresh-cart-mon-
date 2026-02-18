import { getAllBrands } from "@/api/brand.api";
import { Brand } from "@/Types/product.type";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default async function BrandsPage() {
  const brands = await getAllBrands();

  return (
    <div className="container w-[90%] mx-auto my-12">
      <h1 className="text-2xl font-black text-gray-600 mb-12 text-center ">
        Brands
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {brands.map((brand: Brand) => (
          <Link key={brand._id} href={`/brands/${brand._id}`} className="block group">
            <Card className="overflow-hidden border-gray-100 shadow-sm hover:shadow-xl hover:border-emerald-500 hover:-translate-y-1 transition-all duration-500 rounded-[1.5rem] bg-white">
              <CardContent className="p-6 flex flex-col items-center justify-center">
                <div className="h-24 w-full flex items-center justify-center overflow-hidden">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                  />
                </div>
                <h2 className="mt-4 text-sm font-bold text-gray-500 group-hover:text-emerald-600 uppercase tracking-widest transition-colors text-center">
                  {brand.name}
                </h2>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}