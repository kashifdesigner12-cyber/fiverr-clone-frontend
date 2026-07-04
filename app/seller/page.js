import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import WhySell from "@/components/seller/WhySell";
import HowItWorks from "@/components/seller/HowItWorks";
import SuccessStats from "@/components/seller/SuccessStats";
import Testimonials from "@/components/seller/Testimonials";
import SellerCTA from "@/components/seller/SellerCTA";

export default function SellerPage() {
  return (
    <>
      <Navbar />

      <main className="bg-gray-50 min-h-screen">

        {/* Page Header */}
        <section className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-6 py-10">

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">
              <Link
                href="/"
                className="hover:text-green-600 transition"
              >
                Home
              </Link>

              <ChevronRight size={16} />

              <span className="text-gray-900 font-medium">
                Become a Seller
              </span>
            </div>

            {/* Title */}
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Start Selling on DevMarket
              </h1>

              <p className="mt-4 text-lg text-gray-600 leading-8">
                Join thousands of freelancers, showcase your skills,
                connect with clients worldwide, and grow your income
                with DevMarket.
              </p>

              <Link
                href="/seller/create-gig"
                className="inline-flex mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Start Selling
              </Link>
            </div>

          </div>
        </section>

        {/* Sections */}
        <WhySell />

        <HowItWorks />

        <SuccessStats />

        <Testimonials />

        <SellerCTA />

      </main>

      <Footer />
    </>
  );
}