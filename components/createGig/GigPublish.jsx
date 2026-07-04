"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Eye,
  Save,
  Rocket,
  Star,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

export default function GigPublish({ prevStep, onPublish, onSaveDraft }) {
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="rounded-xl bg-emerald-100 p-2.5">
              <Rocket className="text-emerald-600" size={24} />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
              Review & Publish
            </h2>
          </div>
          <p className="text-gray-600 text-base sm:text-lg">
            Review your gig before publishing it to millions of buyers.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {/* Preview */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition">
              <div className="relative h-56 sm:h-64 lg:h-80 bg-gradient-to-br from-gray-100 to-gray-200">
                <Image
                  src="/website-development.webp"
                  fill
                  alt="Gig Preview"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <span className="inline-block bg-emerald-50 text-emerald-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold">
                  Web Development
                </span>

                <h2 className="mt-4 sm:mt-5 text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
                  I will build a modern responsive website using Next.js
                </h2>

                <p className="mt-3 sm:mt-5 text-gray-600 leading-relaxed">
                  Professional website development with responsive design, fast
                  performance, SEO optimization and clean code.
                </p>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-6 sm:mt-8">
                  <div className="flex items-center gap-2">
                    <Star
                      className="fill-yellow-400 text-yellow-400"
                      size={18}
                    />
                    <span className="font-semibold text-gray-900">
                      New Seller
                    </span>
                  </div>
                  <div className="text-emerald-600 font-bold text-xl sm:text-2xl">
                    From $99
                  </div>
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 sm:p-8 hover:shadow-lg transition">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
                Publishing Checklist
              </h3>

              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  "Gig Title Added",
                  "Category Selected",
                  "Pricing Completed",
                  "Gallery Uploaded",
                  "Requirements Added",
                  "Description Written",
                  "SEO Tags Added",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition"
                  >
                    <CheckCircle2 className="text-emerald-500" size={20} />
                    <span className="text-gray-700 text-sm sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6 sm:space-y-8">
            {/* Summary */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 sm:p-8 hover:shadow-lg transition">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                Gig Summary
              </h3>

              <div className="space-y-4 sm:space-y-5 mt-6 sm:mt-8">
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-600">Category</span>
                  <span className="font-semibold text-gray-900">
                    Web Development
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-600">Packages</span>
                  <span className="font-semibold text-gray-900">3</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-600">Starting Price</span>
                  <span className="font-semibold text-emerald-600 text-lg">
                    $99
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-semibold text-gray-900">3 Days</span>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-200 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-emerald-600" size={24} />
                <h3 className="font-bold text-xl text-emerald-800">
                  Ready to Publish
                </h3>
              </div>
              <p className="mt-3 text-gray-700 leading-relaxed">
                Once published, your gig will be visible to buyers worldwide
                after review.
              </p>
            </div>


            {/* Buttons */}
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3.5 sm:py-4 rounded-2xl font-semibold transition">
                <Eye size={18} />
                Preview Gig
              </button>

              <button
                onClick={onSaveDraft}
                className="w-full flex items-center justify-center gap-2 bg-white border-2 border-gray-200 hover:bg-gray-50 text-gray-700 py-3.5 sm:py-4 rounded-2xl font-semibold transition"
              >
                <Save size={18} />
                Save Draft
              </button>

              <button
                onClick={onPublish}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 py-4 sm:py-5 rounded-2xl text-white font-bold text-base sm:text-lg transition shadow-lg shadow-emerald-600/20 hover:shadow-xl"
              >
                <Rocket size={18} />
                Publish Gig
              </button>

              <button
                onClick={prevStep}
                className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-gray-700 text-sm font-medium transition py-2"
              >
                <ArrowLeft size={16} />
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
