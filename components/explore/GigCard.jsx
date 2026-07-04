"use client";

import Image from "next/image";
import {
  Star,
  Heart,
  Clock3,
  BadgeCheck,
} from "lucide-react";

export default function GigCard({ gig }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

      {/* Image */}

      <div className="relative h-60 overflow-hidden">

        <Image
          src={gig.image}
          alt={gig.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        {/* Featured Badge */}

        <span className="absolute left-4 top-4 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white shadow">

          Featured

        </span>

        {/* Wishlist */}

        <button className="absolute right-4 top-4 rounded-full bg-white/90 p-2 shadow transition hover:scale-110 hover:bg-white">

          <Heart
            size={18}
            className="text-gray-600 hover:text-red-500"
          />

        </button>

      </div>

      {/* Content */}

      <div className="p-5">

        {/* Seller */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <Image
              src="/avatar.png"
              alt="Seller"
              width={42}
              height={42}
              className="rounded-full border"
            />

            <div>

              <h4 className="font-semibold text-gray-900">
                {gig.seller}
              </h4>

              <div className="flex items-center gap-1 text-sm text-green-600">

                <BadgeCheck size={14} />

                Level 2 Seller

              </div>

            </div>

          </div>

          <span className="h-3 w-3 rounded-full bg-green-500"></span>

        </div>

        {/* Title */}

        <h3 className="mt-5 line-clamp-2 text-lg font-bold text-gray-900 transition group-hover:text-green-600">

          {gig.title}

        </h3>

        {/* Rating */}

        <div className="mt-4 flex items-center justify-between">

          <div className="flex items-center gap-2">

            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />

            <span className="font-semibold">

              {gig.rating}

            </span>

            <span className="text-gray-500">

              (240)

            </span>

          </div>

          <div className="flex items-center gap-1 text-gray-500">

            <Clock3 size={16} />

            <span className="text-sm">

              3 Days

            </span>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-6 flex items-center justify-between border-t pt-5">

          <div>

            <p className="text-xs uppercase tracking-wide text-gray-500">

              Starting at

            </p>

            <h3 className="text-2xl font-bold text-green-600">

              ${gig.price}

            </h3>

          </div>

          <button className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700 hover:shadow-lg active:scale-95">

            View Details

          </button>

        </div>

      </div>

    </div>
  );
}