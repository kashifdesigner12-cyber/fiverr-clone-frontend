"use client";

import { DollarSign, Clock3, RotateCcw, Package } from "lucide-react";

const packages = [
  {
    title: "Basic",
    color: "bg-green-50 border-green-200",
  },
  {
    title: "Standard",
    color: "bg-blue-50 border-blue-200",
  },
  {
    title: "Premium",
    color: "bg-yellow-50 border-yellow-200",
  },
];

export default function GigPricing({ nextStep, prevStep }) {
  return (
    <section id="pricing" className="scroll-mt-40 bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}

        <div className="mb-10">
          <h2 className="text-4xl font-bold text-black">Pricing Packages</h2>

          <p className="mt-3 text-black">
            Create attractive packages for your buyers.
          </p>
        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-8">
          {packages.map((item) => (
            <div
              key={item.title}
              className={`rounded-3xl border p-8 shadow-sm hover:shadow-xl transition ${item.color}`}
            >
              <div className="flex items-center gap-3">
                <Package className="text-green-600" />

                <h3 className="text-2xl font-bold text-black">{item.title}</h3>
              </div>

              {/* Package Name */}

              <div className="mt-8">
                <label className="font-semibold text-black">Package Name</label>

                <input
                  type="text"
                  placeholder={`${item.title} Package`}
                  className="mt-2 w-full border rounded-xl bg-white text-black placeholder:text-gray-400 p-4 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Description */}

              <div className="mt-6">
                <label className="font-semibold text-black">Description</label>

                <textarea
                  rows={4}
                  placeholder="Describe what's included..."
                  className="mt-2 w-full border rounded-xl bg-white text-black placeholder:text-gray-400 p-4 resize-none outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Price */}

              <div className="mt-6">
                <label className="font-semibold text-black flex items-center gap-2">
                  <DollarSign size={18} className="text-black" />
                  Price ($)
                </label>

                <input
                  type="number"
                  placeholder="50"
                  className="mt-2 w-full border rounded-xl bg-white text-black placeholder:text-gray-400 p-4 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Delivery */}

              <div className="mt-6">
                <label className="font-semibold text-black flex items-center gap-2">
                  <Clock3 size={18} className="text-black" />
                  Delivery Time
                </label>

                <select className="mt-2 w-full border rounded-xl bg-white text-black p-4 outline-none focus:ring-2 focus:ring-green-500">
                  <option className="text-black">1 Day</option>
                  <option className="text-black">2 Days</option>
                  <option className="text-black">3 Days</option>
                  <option className="text-black">5 Days</option>
                  <option className="text-black">7 Days</option>
                  <option className="text-black">10 Days</option>
                  <option className="text-black">14 Days</option>
                </select>
              </div>

              {/* Revisions */}

              <div className="mt-6">
                <label className="font-semibold text-black flex items-center gap-2">
                  <RotateCcw size={18} className="text-black" />
                  Revisions
                </label>

                <select className="mt-2 w-full border rounded-xl bg-white text-black p-4 outline-none focus:ring-2 focus:ring-green-500">
                  <option className="text-black">1 Revision</option>
                  <option className="text-black">2 Revisions</option>
                  <option className="text-black">3 Revisions</option>
                  <option className="text-black">5 Revisions</option>
                  <option className="text-black">Unlimited</option>
                </select>
              </div>

              {/* Features */}

              <div className="mt-8">
                <label className="font-semibold text-black">
                  Features Included
                </label>

                <div className="space-y-3 mt-4">
                  {[
                    "Responsive Design",
                    "Source Code",
                    "SEO Friendly",
                    "Unlimited Support",
                  ].map((feature) => (
                    <label
                      key={feature}
                      className="flex items-center gap-3 text-black"
                    >
                      <input
                        type="checkbox"
                        className="accent-green-600 w-5 h-5"
                      />

                      <span>{feature}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Buttons */}

        <div className="flex justify-between mt-12 border-t pt-8">
          <button
            onClick={prevStep}
            className="rounded-xl border border-gray-300 px-8 py-4 font-semibold text-black transition hover:bg-gray-100"
          >
            ← Back
          </button>

          <button
            onClick={nextStep}
            className="rounded-xl bg-green-600 px-10 py-4 font-semibold text-white transition hover:bg-green-700"
          >
            Continue →
          </button>
        </div>
      </div>
    </section>
  );
}
