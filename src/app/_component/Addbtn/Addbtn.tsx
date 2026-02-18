"use client";
import { addToCart } from '@/CartActions/addToCart.action';
import { Button } from '@/components/ui/button';
import { toast } from "sonner";
import { useCart } from "@/context/CartContext"; 
import { useState } from 'react';

export default function AddBtn({ id }: { id: string }) {
    const { setCount, getLoggedUserCart } = useCart();
    const [loading, setLoading] = useState(false);

    async function addProductToCart() {
        setLoading(true);
        try {
            const res = await addToCart(id);

            if (res?.status === "success") {
                toast.success(res.message || "Product added successfully");

              
                if (res.numOfCartItems) {
                    setCount(res.numOfCartItems);
                } else {
                    setCount((prev: number) => prev + 1);
                }

                await getLoggedUserCart(); 
            } else {
                toast.error(res?.message || "Something went wrong");
            }
        } catch (error) {
            toast.error("Server error, please try again later");
        } finally {
            setLoading(false);
        }
    }
    return (
        <Button
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-800 text-white transition-all mt-2"
            onClick={(e) => {
                e.preventDefault(); 
                e.stopPropagation();
                addProductToCart();
            }}
        >
            {loading ? "Adding..." : "Add To Cart"}
        </Button>
    );
}