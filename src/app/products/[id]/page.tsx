import { getProductDetails } from "@/api/productDetails.api";
import { getRelatedProducts } from "@/ProductCategoryAction/relatedProduct.action";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import AddBtn from "@/app/_component/Addbtn/Addbtn";
import SingleProduct from "@/app/_component/SingleProduct/SingleProduct";
import { Product } from "@/Types/product.type"; 
import Wishlist from "@/app/wishlist/page";
export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;


  const product: Product | null = await getProductDetails(id);

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500 font-bold">
        Product not found!
      </div>
    );
  }


  const allRelated = await getRelatedProducts(product.category._id) as Product[];
  

  const relatedProducts = allRelated.filter((p: Product) => p._id !== id);

  return (
    <div className="container mx-auto px-4 py-16">

      <Card className="max-w-6xl mx-auto border-none shadow-none bg-transparent flex flex-col md:flex-row gap-12 items-start mb-20">
        <div className="w-full md:w-1/3 rounded-[2rem] p-10 flex items-center justify-center">
          <img
            src={product.imageCover}
            alt={product.title}
            className="max-h-300px] w-auto"
          />
        </div>

 
        <div className="w-full md:w-1/2 flex flex-col pt-4">
          <CardContent className="p-0 space-y-6">
            <div>
              <span className="text-emerald-500 font-bold text-sm uppercase tracking-widest">
                {product.category?.name}
              </span>
            
            </div>

            <p className="text-gray-500 text-lg leading-relaxed font-light">
              {product.description}
            </p>

            <div className="flex items-center gap-8">
              <span className="text-4xl font-black text-gray-900">
                {product.price} <span className="text-xl font-medium uppercase">Egp</span>
              </span>

              {product.ratingsAverage && (
                <div className="flex items-center gap-2 bg-yellow-50 text-yellow-500 px-4 py-2 rounded-full text-sm font-bold border border-yellow-100">
                  <i className="fa-solid fa-star"></i>
                  {product.ratingsAverage}
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className="p-0 mt-10">
            <div className="w-full">
              <AddBtn id={product._id} />
            </div>
          </CardFooter>
        </div>
      </Card>

     
      <div className="mt-24 border-t border-gray-100 pt-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">
          Related Products
        </h2>

        {relatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {relatedProducts.slice(0, 10).map((prod: Product) => (
              <SingleProduct key={prod._id} product={prod} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
            <p className="text-gray-400 italic">No related products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}