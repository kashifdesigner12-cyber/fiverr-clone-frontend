"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpDown, SearchX } from "lucide-react";
import GigCard from "./GigCard";

const gigs = [
  {
    title: "Modern Website Development",
    seller: "John Smith",
    rating: 4.9,
    price: 120,
    image: "/website-development.webp",
  },
  {
    title: "Creative Logo Design",
    seller: "Sarah",
    rating: 5.0,
    price: 60,
    image: "/Book Design.webp",
  },
  {
    title: "Professional Video Editing",
    seller: "David",
    rating: 4.8,
    price: 80,
    image: "/video-editing.webp",
  },
  {
    title: "SEO Expert",
    seller: "Alex",
    rating: 4.9,
    price: 90,
    image: "/software-development.webp",
  },
  {
    title: "WordPress Website",
    seller: "Robert",
    rating: 5.0,
    price: 150,
    image: "/website-development.webp",
  },
  {
    title: "Mobile App Development",
    seller: "Emily",
    rating: 4.8,
    price: 250,
    image: "/software-development.webp",
  },
  {
    title: "UI UX Design",
    seller: "Michael",
    rating: 4.9,
    price: 110,
    image: "/Book Design.webp",
  },
  {
    title: "Content Writing",
    seller: "Emma",
    rating: 4.7,
    price: 45,
    image: "/book_publishing.webp",
  },
  {
    title: "Digital Marketing",
    seller: "James",
    rating: 4.8,
    price: 95,
    image: "/software-development.webp",
  },
];

export default function GigGrid() {
  const searchParams = useSearchParams();

  const keyword = searchParams.get("search") || "";

  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);

  const perPage = 6;

  const filtered = useMemo(() => {
    let data = gigs.filter(
      (gig) =>
        gig.title.toLowerCase().includes(keyword.toLowerCase()) ||
        gig.seller.toLowerCase().includes(keyword.toLowerCase()),
    );

    switch (sortBy) {
      case "price-low":
        data.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        data.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        data.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return data;
  }, [keyword, sortBy]);

  const totalPages = Math.ceil(filtered.length / perPage);

  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <>
      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            {keyword ? `Search: "${keyword}"` : "All Freelance Services"}
          </h2>

          <p className="text-gray-500 mt-2">
            {filtered.length} services available
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ArrowUpDown className="text-green-600" size={20} />

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border px-4 py-3 outline-none focus:border-green-600"
          >
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Empty State */}

      {filtered.length === 0 ? (
        <div className="rounded-3xl border bg-white py-24 text-center shadow">
          <SearchX size={70} className="mx-auto text-gray-400" />

          <h3 className="mt-6 text-3xl font-bold">No services found</h3>

          <p className="mt-3 text-gray-500">Try another keyword.</p>
        </div>
      ) : (
        <>
          {/* Grid */}

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((gig, index) => (
              <GigCard key={index} gig={gig} />
            ))}
          </div>

          {/* Pagination */}

          {totalPages > 1 && (
            <div className="mt-14 flex justify-center gap-3">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (num) => (
                  <button
                    key={num}
                    onClick={() => setPage(num)}
                    className={`w-11 h-11 rounded-xl font-semibold transition

                  ${
                    page === num
                      ? "bg-green-600 text-white"
                      : "border hover:bg-green-50"
                  }`}
                  >
                    {num}
                  </button>
                ),
              )}
            </div>
          )}
        </>
      )}
    </>
  );
}
