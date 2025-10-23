"use client";

import Image from "next/image";
import { BiGridVertical } from "react-icons/bi";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { defaultImages } from "@/lib/image-slider-data";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const RightBottomWidget = () => {
  const [images, setImages] = useState<string[]>(defaultImages);
  const [startIndex, setStartIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePrevious = () => {
    setStartIndex((prev) =>
      prev === 0 ? Math.max(0, images.length - 3) : Math.max(0, prev - 3)
    );
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 3 >= images.length ? 0 : prev + 3));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImages((prev) => [...prev, imageUrl]);
    }
  };

  const visibleImages = images.slice(startIndex, startIndex + 3);

  return (
    <div className="bg-[#363C43] rounded-2xl shadow-[5.67px_5.67px_3.78px_0px_rgba(0,0,0,0.4)] px-5 py-4 row-span-1 h-[300px] relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="url(#gradient-stroke)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute top-5 left-3"
      >
        <defs>
          <linearGradient
            id="gradient-stroke"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#A3ADBA" />
            <stop offset="100%" stopColor="#4A4E54" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <circle
          cx="12"
          cy="17"
          r="0.5"
          stroke="url(#gradient-stroke)"
          fill="url(#gradient-stroke)"
        />
      </svg>

      <BiGridVertical className="absolute size-10 left-1 text-[#4A4E54] top-1/2 -translate-y-1/2" />

      <div className="w-[93%] h-full ml-auto pr-4">
        <header className="w-full flex items-center justify-between">
          <button className="bg-[#171717] font-poppins font-medium text-[15px] rounded-2xl h-12 w-[120px] text-white">
            Gallery
          </button>

          <div className="flex items-center gap-8 mr-4">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="h-[42px] w-[131px] bg-white/5 backdrop-blur-lg rounded-full text-[12px] font-semibold font-poppins shadow-[9px_10px_7.1px_0_rgba(0,0,0,0.4),inset_0_0_48.91px_0_rgba(255,255,255,0.05),inset_0_3.26px_3.26px_0_rgba(255,255,255,0.15),-0.5px_-0.5px_6.9px_0_rgba(255,255,255,0.25)] hover:shadow-[6px_6px_5.1px_0_rgba(0,0,0,0.4),inset_0_0_40.91px_0_rgba(255,255,255,0.05),inset_0_3.26px_3.26px_0_rgba(255,255,255,0.10),-0.5px_-0.5px_6.9px_0_rgba(255,255,255,0.20)] transition-all duration-300 cursor-pointer text-white"
            >
              + ADD IMAGE
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrevious}
                className="size-9 text-gray-600 shadow-[-5px_-3px_30px_-10px_#96BEE7,4px_5px_30px_5px_#101213] flex items-center justify-center text-xl rounded-full bg-linear-to-br from-[#303439] to-[#161718] cursor-pointer hover:from-[#161718] transition-all duration-500 ease-in-out group"
              >
                <LuArrowLeft className="group-hover:animate-[nudge_0.4s_ease-in-out] transition-all duration-500 ease-in-out" />
              </button>
              <button
                onClick={handleNext}
                className="size-9 text-gray-600 shadow-[-5px_-3px_30px_-10px_#96BEE7,4px_5px_30px_5px_#101213] flex items-center justify-center text-xl rounded-full bg-linear-to-br from-[#303439] to-[#161718] cursor-pointer hover:from-[#161718] transition-all duration-500 ease-in-out group"
              >
                <LuArrowRight className="group-hover:animate-[nudge_0.4s_ease-in-out] transition-all duration-500 ease-in-out" />
              </button>
            </div>
          </div>
        </header>
        <div id="image-slider" className="mt-4 h-[180px] mr-4 relative">
          <div className="w-full h-full grid grid-cols-3 gap-6 items-end">
            {visibleImages.map((image, index) => (
              <div
                key={`${startIndex + index}`}
                className="relative w-full h-[85%] overflow-hidden rounded-xl hover:scale-110 hover:-rotate-2 transition-all duration-300 ease-in-out hover:-translate-y-3 hover:shadow-xl hover:shadow-black/50 group"
              >
                <Image
                  src={image}
                  alt={`Slide ${startIndex + index + 1}`}
                  fill
                  className="object-cover object-center hover:object-bottom transition-all duration-500 ease-in-out grayscale hover:grayscale-0"
                  sizes="(max-width: 768px) 33vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute h-1 w-[85%] rounded-full shadow-[5.67px_3px_2px_2px_rgba(0,0,0,0.4)] bg-neutral-800 left-12 -bottom-[26px]" />
    </div>
  );
};

export default RightBottomWidget;
