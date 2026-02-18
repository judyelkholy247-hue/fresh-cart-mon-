"use client";

import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import { jwtDecode } from "jwt-decode";
import { getAllOrders } from "@/api/allorder.api";
import { getMyToken } from "@/utilities/getMyToken";
import { Order, TokenPayload } from "@/Types/order.type";
import Link from "next/link";
import { Home, PackageCheck, Hourglass } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";


export default function AllOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const token = await getMyToken();
        if (!token) return;

        const decoded = jwtDecode<TokenPayload>(token);
        const data = (await getAllOrders(decoded.id)) as Order[];
        setOrders(data);
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Could not load orders";
        toast.error(message);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <span className="animate-spin h-10 w-10 border-4 border-emerald-500 border-t-transparent rounded-full"></span>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto my-12 p-4 md:p-8">
      <Toaster richColors position="top-center" />

      <div className="mb-10 text-center md:text-left">
        <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tight">
          My <span className="text-emerald-600">Orders</span>
        </h2>
        <p className="text-gray-500 text-sm mt-1">Review your recent purchases and status.</p>
      </div>

      <div className="space-y-10">
        {orders.length > 0 ? (
          <>
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
         
                <div className="bg-gray-50/50 px-6 py-4 flex justify-between items-center border-b border-gray-100">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Order Details
                  </span>
                  <div className="flex items-center gap-2">
                    {order.isPaid ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold uppercase px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full">
                        <PackageCheck size={12} /> Paid
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-bold uppercase px-3 py-1 bg-amber-100 text-amber-700 rounded-full">
                        <Hourglass size={12} /> Pending
                      </span>
                    )}
                  </div>
                </div>

                <Table>
                  <TableHeader className="bg-white">
                    <TableRow>
                      <TableHead className="w-[80px]">Item</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead className="text-center">Qty</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {order.cartItems?.map((item) => (
                      <TableRow key={item._id} className="hover:bg-transparent">
                        <TableCell>
                          <img
                            src={item.product?.imageCover || "/placeholder-image.png"}
                            alt={item.product?.title}
                            className="w-12 h-12 rounded-lg object-contain bg-gray-50 border border-gray-100"
                          />
                        </TableCell>
                        <TableCell className="font-medium text-gray-800">
                          {item.product?.title}
                        </TableCell>
                        <TableCell className="text-center text-gray-500">
                          {item.count}
                        </TableCell>
                        <TableCell className="text-right font-semibold text-gray-700">
                          {item.price} <small>EGP</small>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <div className="p-6 bg-white flex justify-between items-center border-t border-gray-50">
                  <p className="text-sm text-gray-400 font-medium italic">
                    {order.paymentMethodType === "card" ? "💳 Paid via Card" : "💵 Cash on Delivery"}
                  </p>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Total Paid</p>
                    <p className="text-2xl font-black text-emerald-600">
                      {order.totalOrderPrice} <span className="text-xs font-bold">EGP</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-center pt-6">
              <Link
                href="/"
                className="flex items-center gap-2 bg-gray-900 hover:bg-emerald-600 text-white px-12 py-4 rounded-2xl font-bold transition-all active:scale-95 shadow-xl shadow-gray-200"
              >
                <Home size={18} />
                Go to Home
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-24 bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-medium mb-6">No orders found yet.</p>
            <Link href="/" className="bg-white border border-gray-200 px-6 py-2 rounded-full text-sm font-bold text-emerald-600 hover:bg-emerald-50 transition-colors">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}