import Image from "next/image";
import MainSlider from "./_component/MainSlider/MainSlider";
import CategoriesSlider from "./_component/CategoriesSlider/CategoriesSlider";
import AllProducts from "./_component/AllProducts/AllProducts";
export default async function Home() {
  return (
  <>
  <MainSlider />
  <CategoriesSlider/>
  <AllProducts/>
</>

  );
}
