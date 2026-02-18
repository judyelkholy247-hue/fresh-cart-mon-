'use client';

import React from 'react';
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Category } from "@/Types/cart.type";


export default function CategoryCard({ category: { _id, name, image } }: { category: Category }) {
  return (
    <Link href={`/categories/${_id}`} className="block group">
      <Card className="overflow-hidden border-none shadow-none bg-transparent">
        <CardContent className="p-0">

          <div className="relative aspect-square overflow-hidden rounded-2xl border border-gray-100 shadow-sm transition-all duration-500 group-hover:shadow-xl">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
      
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end justify-center p-6">
              <h2 className="text-white text-xl font-bold text-center tracking-wide uppercase transition-transform duration-300 group-hover:-translate-y-2">
                {name}
              </h2>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}