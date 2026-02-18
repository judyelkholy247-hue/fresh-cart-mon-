'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { getWishlist } from '@/WishlistActions/getWishlist.action';
import { removeFromWishlist } from '@/WishlistActions/removeFromWishlist.action';
import { Product } from "@/Types/product.type";
import SingleProduct from '../_component/SingleProduct/SingleProduct';

export default function Wishlist() {
  const [wishlistData, setWishlistData] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function fetchWishlist() {
    try {
      setIsLoading(true);
      const res = await getWishlist();
      if (res.status === "success") {
        setWishlistData(res.data);
      }
    } catch (error) {
      toast.error("Error loading wishlist");
    } finally {
      setIsLoading(false);
    }
  }

  async function removeProduct(id: string) {
    try {
      setLoadingId(id);
      const res = await removeFromWishlist(id);
      if (res.status === "success") {
        setWishlistData((prev) => prev.filter(item => item._id !== id));
        toast.success("Product removed from wishlist");
      }
    } catch (error) {
      toast.error("Failed to remove product");
    } finally {
      setLoadingId(null);
    }
  }

  useEffect(() => {
    fetchWishlist();
  }, []);

  if (isLoading) return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
    </div>
  );

  return (
    <div className="container mx-auto p-4 max-w-6xl font-sans">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h1 className="text-2xl font-black text-gray-700 mb-8 border-b pb-4">
          <i className="fa-solid fa-heart text-red-600 mr-2"></i> My Wishlist
        </h1>

        {wishlistData && wishlistData.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {wishlistData.map((product) => (
              <div key={product._id} className="relative group">
                
                <div className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <SingleProduct product={product} />
                </div>

          
                <button 
                  disabled={loadingId === product._id}
                  className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform active:scale-90"
                  onClick={(e) => {
                    e.preventDefault(); 
                    removeProduct(product._id);
                  }}
                >
                  {loadingId === product._id ? (
                    <i className="fas fa-spinner fa-spin text-gray-400"></i>
                  ) : (
                    <i className="fa-solid fa-heart text-xl text-red-600"></i>
                  )}
                </button>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
             <i className="fa-regular fa-heart text-5xl text-gray-300 mb-4 block"></i>
             <p className="text-gray-400 text-lg">Your wishlist is currently empty</p>
          </div>
        )}
      </div>
    </div>
  );
}