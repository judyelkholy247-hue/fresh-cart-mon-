import { getAllProducts } from "@/api/allProduct"
import SingleProduct from "../SingleProduct/SingleProduct"

export default async function AllProducts() {

    const data = await getAllProducts()

    return (
        <div className="container w-[80%] mx-auto my-10">
            <div className="flex flex-wrap -mx-2">
                {data.map((prod) => (
                    <div key={prod._id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 p-2">
                         <SingleProduct product={prod} />
                    </div>
                ))}
            </div>
        </div>
    )
}