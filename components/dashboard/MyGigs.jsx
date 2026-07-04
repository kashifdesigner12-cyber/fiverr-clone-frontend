"use client";

import Link from "next/link";
import { Plus, Search, Filter } from "lucide-react";
import GigCard from "./GigCard";

const gigs = [
  {
    id: 1,
    title: "I will build a professional Next.js website",
    image: "/images/gig1.jpg",
    price: 120,
    rating: 4.9,
    reviews: 125,
    orders: 45,
    views: 2300,
    status: "Active",
  },
  {
    id: 2,
    title: "I will develop Node.js REST API",
    image: "/images/gig2.jpg",
    price: 180,
    rating: 5.0,
    reviews: 96,
    orders: 31,
    views: 1700,
    status: "Active",
  },
  {
    id: 3,
    title: "I will create React dashboard",
    image: "/images/gig3.jpg",
    price: 95,
    rating: 4.8,
    reviews: 72,
    orders: 20,
    views: 980,
    status: "Paused",
  },
];

export default function MyGigs() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5">

        <div>

          <h1 className="text-3xl font-bold">
            My Gigs
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all your active gigs.
          </p>

        </div>

        <Link
          href="/seller/create-gig"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold"
        >
          <Plus size={20} />

          Create New Gig

        </Link>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl border p-5 flex flex-col lg:flex-row gap-4">

        <div className="relative flex-1">

          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            placeholder="Search your gigs..."
            className="w-full h-12 border rounded-xl pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500"
          />

        </div>

        <button className="border rounded-xl px-6 flex items-center justify-center gap-2 hover:border-green-500">

          <Filter size={18} />

          Filter

        </button>

      </div>

      {/* Cards */}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

        {gigs.map((gig) => (
          <GigCard
            key={gig.id}
            gig={gig}
          />
        ))}

      </div>

    </div>
  );
}