"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useRef } from "react";

const services = [
  {
    title: "TikTok Shop Setup",
    image: "/tiktok-shop.webp",
  },
  {
    title: "Vibe Coding",
    image: "/vibe_coding.webp",
  },
  {
    title: "Website Development",
    image: "/website-development.webp",
  },
  {
    title: "Video Editing",
    image: "/video-editing.webp",
  },
  {
    title: "Software Development",
    image: "/software-development.webp",
  },
  {
    title: "Book Publishing",
    image: "/book_publishing.webp",
  },
  {
    title: "Book Design",
    image: "/Book Design.webp",
  },
  {
    title: "Voice Over",
    image: "/voice-over.webp",
  },
];

export default function PopularServices() {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="flex items-center justify-between mb-12">

          <h2 className="text-5xl font-light text-gray-900">
            Popular Services
          </h2>

          <div className="flex gap-3">

            <button
              onClick={scrollLeft}
              className="w-12 h-12 rounded-full border bg-white shadow hover:bg-green-600 hover:text-white transition"
            >
              <ChevronLeft className="mx-auto" />
            </button>

            <button
              onClick={scrollRight}
              className="w-12 h-12 rounded-full border bg-white shadow hover:bg-green-600 hover:text-white transition"
            >
              <ChevronRight className="mx-auto" />
            </button>

          </div>

        </div>

        {/* Cards */}

        <div
          ref={sliderRef}
          className="flex gap-8 overflow-x-auto scroll-smooth scrollbar-hide pb-4"
        >

          {services.map((service, index) => (
            <div
              key={index}
              className="group relative min-w-[290px] rounded-3xl bg-[#013914] p-5 overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(34,197,94,.35)]"
            >

              <h3 className="text-white text-3xl font-bold mb-6 leading-tight">
                {service.title}
              </h3>

              <div className="relative h-64 rounded-2xl overflow-hidden">

                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

                {/* Hover Button */}

                <div className="absolute bottom-5 left-5 opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">

                  <button className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded-full font-semibold shadow-lg">

                    Explore

                    <ArrowRight size={18} />

                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}