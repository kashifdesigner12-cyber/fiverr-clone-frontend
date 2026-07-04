"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight, SlidersHorizontal } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import CategoryFilter from "@/components/explore/CategoryFilter";
import SidebarFilter from "@/components/explore/SidebarFilter";
import GigGrid from "@/components/explore/GigGrid";

export default function ExplorePage() {
  return (
    <>
      <Navbar />

      {/* Main Content */}
      <section className="bg-gray-50 min-h-screen py-10">

        <div className="max-w-7xl mx-auto px-6">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">

            <Link
              href="/"
              className="hover:text-green-600 transition"
            >
              Home
            </Link>

            <ChevronRight size={16} />

            <span className="font-medium text-gray-800">
              Explore
            </span>

          </div>

          {/* Page Header */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

              <div>

                <h1 className="text-4xl font-bold text-gray-900">
                  Explore Services
                </h1>

                <p className="text-gray-500 mt-3 max-w-2xl">
                  Browse thousands of professional freelancers and
                  discover high-quality services for your next project.
                </p>

              </div>

              <button className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-300 hover:border-green-600 hover:text-green-600 transition">

                <SlidersHorizontal size={20} />

                <span className="font-medium">
                  Advanced Filters
                </span>

              </button>

            </div>

          </div>

          {/* Categories */}
          <div className="mb-8">
            <CategoryFilter />
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <SidebarFilter />
            </aside>

            {/* Gig Grid */}
            <main className="lg:col-span-3">
              <Suspense
                fallback={
                  <div className="text-center py-20 text-gray-500">
                    Loading services...
                  </div>
                }
              >
                <GigGrid />
              </Suspense>
            </main>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}