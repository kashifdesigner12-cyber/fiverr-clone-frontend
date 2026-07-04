"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star, ArrowRight } from "lucide-react";

const gigs = [
  {
    id: 1,
    title: "Professional Next.js Website",
    seller: "John Smith",
    rating: 4.9,
    price: 120,
    image: "/website-development.webp",
  },
  {
    id: 2,
    title: "Modern UI UX Design",
    seller: "Sarah",
    rating: 5.0,
    price: 80,
    image: "/Book Design.webp",
  },
  {
    id: 3,
    title: "Video Editing Service",
    seller: "David",
    rating: 4.8,
    price: 70,
    image: "/video-editing.webp",
  },
  {
    id: 4,
    title: "SEO Optimization",
    seller: "Alex",
    rating: 4.9,
    price: 90,
    image: "/software-development.webp",
  },
];

export default function RelatedGigs() {
  return (
    <section className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h2 className="text-3xl font-bold text-gray-900">
            Similar Services
          </h2>

          <p className="text-gray-500 mt-2">
            You may also like these professional services.
          </p>

        </div>

        <Link
          href="/explore"
          className="hidden md:flex items-center gap-2 text-green-600 font-semibold hover:gap-3 transition-all"
        >
          View All
          <ArrowRight size={18} />
        </Link>

      </div>

      {/* Cards */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        {gigs.map((gig) => (

          <div
            key={gig.id}
            className="group rounded-2xl overflow-hidden border border-gray-200 bg-white hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
          >

            {/* Image */}

            <div className="relative h-52 overflow-hidden">

              <Image
                src={gig.image}
                alt={gig.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-700"
              />

              <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:bg-red-50">

                <Heart
                  size={18}
                  className="text-gray-600 hover:text-red-500"
                />

              </button>

            </div>

            {/* Content */}

            <div className="p-5">

              <span className="inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">

                Featured

              </span>

              <h3 className="font-bold text-lg mt-4 line-clamp-2 group-hover:text-green-600 transition">

                {gig.title}

              </h3>

              <p className="text-gray-500 mt-2">

                by {gig.seller}

              </p>

              <div className="flex items-center gap-2 mt-4">

                <Star
                  size={17}
                  className="fill-yellow-400 text-yellow-400"
                />

                <span className="font-semibold">

                  {gig.rating}

                </span>

                <span className="text-gray-400">

                  (250)

                </span>

              </div>

              <div className="border-t mt-5 pt-5 flex items-center justify-between">

                <div>

                  <p className="text-xs uppercase text-gray-400">

                    Starting at

                  </p>

                  <h3 className="text-2xl font-bold text-green-600">

                    ${gig.price}

                  </h3>

                </div>

                <Link
                  href={`/gig/${gig.id}`}
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold transition hover:shadow-lg"
                >
                  View Gig
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Mobile Button */}

      <div className="mt-10 md:hidden">

        <Link
          href="/explore"
          className="block text-center bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition"
        >
          Explore More Services
        </Link>

      </div>

    </section>
  );
}