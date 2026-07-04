"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "/website-development.webp",
  "/software-development.webp",
  "/video-editing.webp",
  "/Book Design.webp",
];

export default function GigGallery() {
  const [active, setActive] = useState(0);

  const nextImage = () => {
    setActive((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActive((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6">

      {/* Heading */}

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Gig Preview
      </h2>

      {/* Main Image */}

      <div className="relative overflow-hidden rounded-2xl">

        <div className="relative h-[500px]">

          <Image
            src={images[active]}
            alt="Gig Preview"
            fill
            priority
            className="object-cover transition duration-500 hover:scale-105"
          />

        </div>

        {/* Left */}

        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg hover:bg-green-600 hover:text-white transition"
        >
          <ChevronLeft className="mx-auto" />
        </button>

        {/* Right */}

        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg hover:bg-green-600 hover:text-white transition"
        >
          <ChevronRight className="mx-auto" />
        </button>

      </div>

      {/* Thumbnails */}

      <div className="grid grid-cols-4 gap-4 mt-6">

        {images.map((image, index) => (

          <button
            key={index}
            onClick={() => setActive(index)}
            className={`relative h-24 rounded-xl overflow-hidden border-4 transition-all ${
              active === index
                ? "border-green-600"
                : "border-transparent hover:border-green-300"
            }`}
          >

            <Image
              src={image}
              alt={`Preview ${index + 1}`}
              fill
              className="object-cover"
            />

          </button>

        ))}

      </div>

    </section>
  );
}