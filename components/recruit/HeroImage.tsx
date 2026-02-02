"use client";

import Image from "next/image";
import { useState } from "react";

interface HeroImageProps {
  imagePath: string;
  alt: string;
}

export default function HeroImage({ imagePath, alt }: HeroImageProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative w-full h-64 md:h-96 lg:h-[500px] rounded-xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
      {!imageError ? (
        <div className="relative w-full h-full">
          <Image
            src={imagePath}
            alt={alt}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
            priority
          />
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
          <svg
            className="w-24 h-24 md:w-32 md:h-32 mb-4 text-slate-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <p className="text-sm md:text-base">画像は後で差し替え</p>
          <p className="text-xs text-slate-400 mt-2">public{imagePath}</p>
        </div>
      )}
    </section>
  );
}
