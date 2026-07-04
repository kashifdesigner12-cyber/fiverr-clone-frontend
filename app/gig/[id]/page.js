import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import GigGallery from "@/components/gig/GigGallery";
import GigInfo from "@/components/gig/GigInfo";
import PricingCard from "@/components/gig/PricingCard";
import SellerCard from "@/components/gig/SellerCard";
import Reviews from "@/components/gig/Reviews";
import FAQ from "@/components/gig/FAQ";
import RelatedGigs from "@/components/gig/RelatedGigs";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function GigDetailsPage() {
  return (
    <>
      <Navbar />

      <section className="bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-green-600">
              Home
            </Link>

            <ChevronRight size={16} />

            <Link href="/explore" className="hover:text-green-600">
              Explore
            </Link>

            <ChevronRight size={16} />

            <span className="text-gray-900 font-medium">Gig Details</span>
          </div>

          {/* Main Layout */}

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left */}

            <div className="lg:col-span-2 space-y-10">
              <GigInfo />

              <GigGallery />

              <SellerCard />

              <Reviews />

              <FAQ />

              <RelatedGigs />
            </div>

            {/* Right */}

            <div>
              <PricingCard />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
