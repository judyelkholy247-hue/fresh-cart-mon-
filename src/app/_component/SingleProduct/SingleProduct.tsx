'use client';
import React, { useState } from 'react';
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Product } from "@/api/allProduct";
import AddBtn from '../Addbtn/Addbtn'; 
import { toast } from 'sonner';
import { addToWishlist } from '@/WishlistActions/addToWishlist.action';
interface ProductProps {
  product: Product;
}
export default function SingleProduct({ product }: ProductProps) {
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);

  async function handleAddToWishlist(e: React.MouseEvent) {
    e.preventDefault(); 
    try {
      setIsWishlistLoading(true);
      const res = await addToWishlist(product._id);
      if (res.status === "success") {
        setIsInWishlist(true);
        toast.success("Added to Wishlist");
      }
    } catch (error) {
      toast.error("Please login first");
    } finally {
      setIsWishlistLoading(false);
    }
  }

  return (
    <Card className="h-full flex flex-col justify-between transition-all duration-300 hover:shadow-md relative group border-gray-50">

      <button 
        onClick={handleAddToWishlist}
        disabled={isWishlistLoading}
        className="absolute top-5 right-5 z-20 transition-transform active:scale-90"
      >
        {isWishlistLoading ? (
          <i className="fa-solid fa-spinner fa-spin text-emerald-500 text-lg"></i>
        ) : (
          <i className={`fa-solid fa-heart text-2xl ${isInWishlist ? 'text-red-500' : 'text-gray-300 hover:text-red-400'}`}></i>
        )}
      </button>
      <Link href={`/products/${product._id}`} className="no-underline flex flex-col grow">
        <CardContent className="p-4 flex flex-col gap-2 grow">
          <div className="relative overflow-hidden rounded-md">
            <img
              src={product.imageCover}
              alt={product.title}
              className="w-full h-48 object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider">
            {product.category?.name}
          </p>
          <h2 className="text-sm font-bold text-gray-800 line-clamp-1">
            {product.title}
          </h2>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <div className="flex justify-between items-center w-full">
            <span className="text-gray-900 font-bold">{product.price} EGP</span>
            <span className="flex items-center gap-1 text-xs font-bold">
              <i className="fa-solid fa-star text-yellow-400"></i>
              {product.ratingsAverage}
            </span>
          </div>
        </CardFooter>
      </Link>

     
      <div className="p-4 pt-0">
        <AddBtn id={product._id} />
      </div>
    </Card>
  );
}