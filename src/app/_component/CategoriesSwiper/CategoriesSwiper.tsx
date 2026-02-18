"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import Link from "next/link"; 

import { Category } from "@/Types/product.type"; 

export default function CategoriesSwiper({ categories }: { categories: Category[] }) {
  return (

    
    <div className="container mx-auto w-[90%] my-10">
        <h2 className="text-3xl font-bold text-gray-800">
            
          </h2>
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        loop={true}
        slidesPerView={2} 
        spaceBetween={15}
        breakpoints={{
          640: { slidesPerView: 3, spaceBetween: 15 },
          768: { slidesPerView: 4, spaceBetween: 20 },
          1024: { slidesPerView: 6, spaceBetween: 20 },
          1280: { slidesPerView: 7, spaceBetween: 20 },
        }}
        className="pb-10" 
      >
        {categories.map((categ: Category) => (
          <SwiperSlide key={categ._id}>
            <Link 
              href={`/categories/${categ._id}`} 
              className="flex flex-col items-center group cursor-pointer"
            >
     
              <div className="relative w-full h-[160px] overflow-hidden rounded-2xl border border-gray-100 transition-all group-hover:border-emerald-500 group-hover:shadow-md bg-gray-50">
                <Image
                  src={categ.image}
                  alt={categ.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 14vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <p className="text-center text-sm mt-3 font-bold text-gray-700 group-hover:text-emerald-600 transition-colors uppercase tracking-tight">
                {categ.name}
              </p>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}