import CategoriesSwiper from "../CategoriesSwiper/CategoriesSwiper"; 

export default async function CategoriesSlider() {
 
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories", {
    cache: "no-store",
  });
  
  const { data } = await res.json();

  return (
    <div className="w-full container mx-auto w-[90%] flex flex-wrap lg:flex-nowrap my-6">
      <CategoriesSwiper categories={data} />
    </div>
  );
}