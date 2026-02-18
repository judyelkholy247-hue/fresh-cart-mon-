'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { getUserCart } from '@/CartActions/getUserCart.action';
import { removeCartItem } from '@/CartActions/removeCartItem.action';
import { updateCartItem } from '@/CartActions/updateCartItem.action';
import { removeAll } from '@/CartActions/removeCart.action';
import { useCart } from '@/context/CartContext';
import { Cart as CartType, ProductCartType } from '@/Types/cart.type';

export default function Cart() {
  const [cartData, setCartData] = useState<CartType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const { setCount } = useCart();

  async function fetchCart() {
    try {
      setIsLoading(true);
      const res = await getUserCart();
      if (res?.status === 'success') {
        setCartData(res);
        setCount(res.numOfCartItems);
      }
    } catch {
      toast.error('Error loading cart');
    } finally {
      setIsLoading(false);
    }
  }

  async function removeUserCart() {
    const previousData = cartData;
    setCartData(null);
    setCount(0);
    setIsProcessing(true);

    try {
      const res = await removeAll();
      if (res.status !== 'success') throw new Error();
      toast.success('Cart cleared');
    } catch {
      setCartData(previousData);
      setCount(previousData?.numOfCartItems || 0);
      toast.error('Failed to clear cart');
    } finally {
      setIsProcessing(false);
    }
  }

  async function removeProduct(id: string) {
    if (!cartData) return;
    const previousData = { ...cartData };
    
    const filteredProducts = cartData.data.products.filter(item => item.product._id !== id);
    const removedItem = cartData.data.products.find(item => item.product._id === id);
    const newPrice = cartData.data.totalCartPrice - (removedItem ? removedItem.price * removedItem.count : 0);
    const newCount = cartData.numOfCartItems - 1;

    setCartData({ ...cartData, numOfCartItems: newCount, data: { ...cartData.data, products: filteredProducts, totalCartPrice: newPrice } });
    setCount(newCount);
    setIsProcessing(true);

    try {
      const res = await removeCartItem(id);
      if (res.status !== 'success') throw new Error();
      toast.success('Product removed');
    } catch {
      setCartData(previousData);
      setCount(previousData.numOfCartItems);
      toast.error('Failed to remove');
    } finally {
      setIsProcessing(false);
    }
  }

  async function updateQuantity(id: string, newCountValue: number) {
    if (newCountValue < 1 || !cartData) return;

    const previousData = JSON.parse(JSON.stringify(cartData));
    
    const updatedProducts = cartData.data.products.map(item => {
      if (item.product._id === id) {
        return { ...item, count: newCountValue };
      }
      return item;
    });

    const newTotalPrice = updatedProducts.reduce((total, item) => total + (item.price * item.count), 0);
    const totalItemsInNavbar = updatedProducts.reduce((total, item) => total + item.count, 0);

    setCartData({ ...cartData, data: { ...cartData.data, products: updatedProducts, totalCartPrice: newTotalPrice } });
    setCount(totalItemsInNavbar);
    setIsProcessing(true);

    try {
      const res = await updateCartItem(id, newCountValue);
      if (res.status !== 'success') throw new Error();
    } catch {
      setCartData(previousData);
      const oldNavbarCount = previousData.data.products.reduce((t: number, i: any) => t + i.count, 0);
      setCount(oldNavbarCount);
      toast.error('Failed to update quantity');
    } finally {
      setIsProcessing(false);
    }
  }

  useEffect(() => {
    fetchCart();
  }, []);

  if (isLoading) return <p className="text-center py-20 font-bold text-emerald-600 animate-pulse text-2xl">Cart Loading...</p>;

  const products = cartData?.data?.products ?? [];

  return (
    <div className="bg-gray-50 py-8 min-h-screen">
      <div className="mx-auto max-w-screen-xl px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Shopping Cart</h2>
          {products.length > 0 && (
            <button
              onClick={removeUserCart}
              disabled={isProcessing}
              className="text-white bg-red-600 hover:bg-red-700 font-medium rounded-lg text-sm px-5 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Clear Cart
            </button>
          )}
        </div>

        <div className="w-full mb-8 overflow-hidden shadow-sm rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4 text-center">Quantity</th>
                <th className="px-6 py-4 text-center">Price</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.length > 0 ? (
                products.map((item) => (
                  <tr key={item.product._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-4">
                      <img src={item.product.imageCover} className="w-20 h-20 object-contain rounded-md border" alt={item.product.title} />
                      <span className="font-bold text-gray-900">{item.product.title}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.product._id, item.count - 1)}
                          disabled={isProcessing || item.count <= 1}
                          className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-30"
                        > - </button>
                        <span className="font-bold w-8">{item.count}</span>
                        <button
                          onClick={() => updateQuantity(item.product._id, item.count + 1)}
                          disabled={isProcessing}
                          className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-30"
                        > + </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-emerald-600 text-center">
                      {item.price * item.count} EGP
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => removeProduct(item.product._id)}
                        disabled={isProcessing}
                        className="text-red-500 hover:underline disabled:opacity-30"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-20 text-gray-400 font-medium">
                    Your cart is empty
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {products.length > 0 && (
          <div className="w-full mt-6 bg-white rounded-xl border p-6 flex justify-between items-center shadow-sm">
            <div>
              <p className="text-gray-500 text-sm">Total Price</p>
              <p className="text-3xl font-black text-emerald-600">{cartData?.data?.totalCartPrice} EGP</p>
            </div>
            <Link href={`/checkout/${cartData?.data?._id}`}>
              <button disabled={isProcessing} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-12 rounded-xl transition disabled:opacity-50">
                Checkout
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}