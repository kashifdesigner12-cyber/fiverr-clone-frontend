"use client";

import Image from "next/image";
import { Star, ThumbsUp, CheckCircle2 } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "John Smith",
    country: "United States",
    avatar: "/avatar.png",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Outstanding work! The website exceeded my expectations. Communication was excellent and delivery was on time. Highly recommended!",
  },
  {
    id: 2,
    name: "Sarah Williams",
    country: "United Kingdom",
    avatar: "/avatar.png",
    rating: 5,
    date: "1 month ago",
    comment:
      "Amazing experience. Professional developer with excellent coding skills. Will definitely hire again.",
  },
  {
    id: 3,
    name: "David Miller",
    country: "Canada",
    avatar: "/avatar.png",
    rating: 4,
    date: "2 months ago",
    comment:
      "Great quality work and very responsive throughout the project. Recommended seller.",
  },
];

const ratingBars = [
  { star: 5, percent: 90 },
  { star: 4, percent: 7 },
  { star: 3, percent: 2 },
  { star: 2, percent: 1 },
  { star: 1, percent: 0 },
];

export default function Reviews() {
  return (
    <section className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Reviews</h2>

      {/* Overall Rating */}

      <div className="grid lg:grid-cols-2 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <Star className="fill-yellow-400 text-yellow-400" size={28} />

            <h3 className="text-5xl font-bold">4.9</h3>
          </div>

          <p className="text-gray-500 mt-2">Based on 1,284 Reviews</p>
        </div>

        <div className="space-y-4">
          {ratingBars.map((item) => (
            <div key={item.star} className="flex items-center gap-4">
              <span className="w-5 font-medium">{item.star}</span>

              <Star size={16} className="fill-yellow-400 text-yellow-400" />

              <div className="flex-1 h-3 rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full bg-green-600 rounded-full"
                  style={{ width: `${item.percent}%` }}
                />
              </div>

              <span className="text-sm text-gray-500 w-10">
                {item.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}

      <div className="mt-12 space-y-10">
        {reviews.map((review) => (
          <div key={review.id} className="border-t pt-8">
            <div className="flex items-start gap-4">
              <Image
                src={review.avatar}
                alt={review.name}
                width={60}
                height={60}
                className="rounded-full border"
              />

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg">{review.name}</h3>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <CheckCircle2 size={15} className="text-green-600" />

                      {review.country}
                    </div>
                  </div>

                  <span className="text-sm text-gray-500">{review.date}</span>
                </div>

                <div className="flex items-center gap-1 mt-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={17}
                      className={`${
                        star <= review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-5 text-gray-600 leading-8">{review.comment}</p>

                <div className="mt-5 flex gap-4">
                  <button className="flex items-center gap-2 rounded-xl border px-5 py-2 hover:bg-green-50 transition">
                    <ThumbsUp size={18} />
                    Helpful
                  </button>

                  <button className="rounded-xl border px-5 py-2 hover:bg-gray-100 transition">
                    Reply
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}

      <div className="text-center mt-12">
        <button className="rounded-xl border border-green-600 text-green-600 px-8 py-3 font-semibold hover:bg-green-600 hover:text-white transition">
          Load More Reviews
        </button>
      </div>
    </section>
  );
}
