"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";

const img1 = "/images/grocery-banner-2.jpeg";
const img2 = "/images/grocery-banner.png";
const img4 = "/images/slider-image-2.jpeg";
const img5 = "/images/slider-image-3.jpeg";

export default function MainSlider() {
  return (





    <div className="container mx-auto w-[90%] flex flex-wrap lg:flex-nowrap my-6 rounded-[2rem] overflow-hidden shadow-sm">
      <div className="w-full lg:w-3/4">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          modules={[Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true} 
          className="h-[300px] md:h-[400px]" 
        >
          {[img1, img4, img5].map((src, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full">
                <Image
                  src={src}
                  alt={`slider-${index}`}
                  fill
                  priority={index === 0} 
                  sizes="(max-width: 1024px) 100vw, 75vw"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>



      <div className="hidden lg:flex lg:w-1/4 flex-col">
        {[img2, img4].map((src, index) => (
          <div key={index} className="relative w-full h-[200px]">
            <Image
              src={src}
              alt={`banner-${index}`}
              fill
              sizes="25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}