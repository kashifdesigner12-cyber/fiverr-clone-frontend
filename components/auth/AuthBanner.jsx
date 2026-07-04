"use client";

import Image from "next/image";
import { Check } from "lucide-react";

export default function AuthBanner() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#8A2E44] p-14">

      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10"></div>

      {/* Content */}
      <div className="relative z-10">

        <h2 className="text-6xl font-bold text-white leading-tight">
          Success <br /> starts here
        </h2>

        <div className="mt-12 space-y-8">

          <div className="flex gap-4">
            <Check className="text-white mt-1" />
            <p className="text-3xl text-white">
              Over 700 categories
            </p>
          </div>

          <div className="flex gap-4">
            <Check className="text-white mt-1" />
            <p className="text-3xl text-white">
              Quality work done faster
            </p>
          </div>

          <div className="flex gap-4">
            <Check className="text-white mt-1" />
            <p className="text-3xl text-white">
              Access to talent and businesses
              across the globe
            </p>
          </div>

        </div>

      </div>

      {/* Girl Image */}

      <Image
        src="/images/auth-banner.png"
        alt="Girl"
        width={650}
        height={700}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 object-contain pointer-events-none"
        priority
      />

    </div>
  );
}