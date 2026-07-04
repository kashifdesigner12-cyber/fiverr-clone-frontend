"use client";

import Image from "next/image";
import {
  Star,
  Heart,
  Share2,
  Clock3,
  RefreshCcw,
  BadgeCheck,
} from "lucide-react";

export default function GigInfo() {
  return (
    <section className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8">

      {/* Category */}

      <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">

        Web Development

      </span>

      {/* Title */}

      <h1 className="text-4xl font-bold text-gray-900 leading-tight mt-5">

        I will build a modern, responsive and professional Next.js website for your business

      </h1>

      {/* Seller */}

      <div className="flex flex-wrap items-center gap-5 mt-8">

        <div className="flex items-center gap-3">

          <Image
            src="/avatar.png"
            width={55}
            height={55}
            alt="Seller"
            className="rounded-full border"
          />

          <div>

            <h3 className="font-bold text-lg">

              Kashif Studio

            </h3>

            <div className="flex items-center gap-2 text-green-600 text-sm">

              <BadgeCheck size={16} />

              Top Rated Seller

            </div>

          </div>

        </div>

        <div className="h-8 border-l"></div>

        {/* Rating */}

        <div className="flex items-center gap-2">

          <Star
            size={18}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="font-semibold">

            4.9

          </span>

          <span className="text-gray-500">

            (1,284 Reviews)

          </span>

        </div>

      </div>

      {/* Info */}

      <div className="grid md:grid-cols-3 gap-5 mt-8">

        <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-5">

          <Clock3 className="text-green-600" />

          <div>

            <p className="text-sm text-gray-500">

              Delivery

            </p>

            <h4 className="font-semibold">

              3 Days

            </h4>

          </div>

        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-5">

          <RefreshCcw className="text-green-600" />

          <div>

            <p className="text-sm text-gray-500">

              Revisions

            </p>

            <h4 className="font-semibold">

              Unlimited

            </h4>

          </div>

        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-5">

          <BadgeCheck className="text-green-600" />

          <div>

            <p className="text-sm text-gray-500">

              Response Time

            </p>

            <h4 className="font-semibold">

              1 Hour

            </h4>

          </div>

        </div>

      </div>

      {/* Description */}

      <div className="mt-10">

        <h2 className="text-2xl font-bold mb-5">

          About This Gig

        </h2>

        <p className="text-gray-600 leading-8">

          Looking for a high-quality, fast and SEO-friendly website?

          I specialize in creating modern web applications using Next.js,
          React and Tailwind CSS.

          Your website will be responsive, optimized, secure and professionally designed.

        </p>

      </div>

      {/* Actions */}

      <div className="flex flex-wrap gap-4 mt-10">

        <button className="flex items-center gap-2 border rounded-xl px-6 py-3 hover:bg-red-50 transition">

          <Heart size={18} />

          Save

        </button>

        <button className="flex items-center gap-2 border rounded-xl px-6 py-3 hover:bg-gray-100 transition">

          <Share2 size={18} />

          Share

        </button>

      </div>

    </section>
  );
}