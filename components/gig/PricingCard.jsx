"use client";

import { useState } from "react";
import {
  Check,
  Clock3,
  RefreshCcw,
  ShoppingCart,
  MessageCircle,
} from "lucide-react";

const packages = {
  Basic: {
    price: 99,
    title: "Basic Website",
    description: "Landing page with responsive design and contact form.",
    delivery: "3 Days",
    revisions: "2 Revisions",
    features: [
      "1 Page Website",
      "Responsive Design",
      "Contact Form",
      "Source Code",
    ],
  },

  Standard: {
    price: 199,
    title: "Business Website",
    description: "Multi-page business website with premium UI and animations.",
    delivery: "5 Days",
    revisions: "5 Revisions",
    features: [
      "5 Pages",
      "Premium Design",
      "Animations",
      "Admin Panel",
      "SEO Ready",
      "Source Code",
    ],
  },

  Premium: {
    price: 399,
    title: "Full Stack Website",
    description:
      "Complete web application with dashboard, authentication and database.",
    delivery: "7 Days",
    revisions: "Unlimited",
    features: [
      "Unlimited Pages",
      "Authentication",
      "Dashboard",
      "Database",
      "API Integration",
      "Admin Panel",
      "SEO Optimization",
      "Deployment",
    ],
  },
};

export default function PricingCard() {
  const [active, setActive] = useState("Basic");

  const current = packages[active];

  return (
    <aside className="sticky top-28 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg text-gray-900">

      {/* Tabs */}

      <div className="grid grid-cols-3">

        {Object.keys(packages).map((pkg) => (

          <button
            key={pkg}
            onClick={() => setActive(pkg)}
            className={`py-4 font-semibold transition ${
              active === pkg
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-900 hover:bg-gray-200"
            }`}
          >
            {pkg}
          </button>

        ))}

      </div>

      <div className="p-7">

        {/* Price */}

        <div className="flex items-start justify-between">

          <div>

            <h2 className="text-2xl font-bold text-gray-900">
              {current.title}
            </h2>

            <p className="mt-2 text-gray-600">
              {current.description}
            </p>

          </div>

          <h3 className="text-4xl font-bold text-green-600">
            ${current.price}
          </h3>

        </div>

        {/* Delivery */}

        <div className="mt-8 flex gap-6 text-sm text-gray-700">

          <div className="flex items-center gap-2">
            <Clock3 size={18} className="text-green-600" />
            <span>{current.delivery}</span>
          </div>

          <div className="flex items-center gap-2">
            <RefreshCcw size={18} className="text-green-600" />
            <span>{current.revisions}</span>
          </div>

        </div>

        {/* Features */}

        <div className="mt-8 space-y-4">

          {current.features.map((item) => (

            <div
              key={item}
              className="flex items-center gap-3"
            >

              <Check
                size={18}
                className="text-green-600"
              />

              <span className="text-gray-800">
                {item}
              </span>

            </div>

          ))}

        </div>

        {/* Buttons */}

        <button className="mt-10 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-semibold text-white transition hover:bg-green-700 hover:shadow-xl active:scale-95">

          <ShoppingCart size={20} />

          Continue (${current.price})

        </button>

        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-4 font-semibold text-gray-900 transition hover:bg-gray-50">

          <MessageCircle size={20} />

          Contact Seller

        </button>

        {/* Footer */}

        <div className="mt-8 rounded-2xl bg-green-50 p-5 border border-green-100">

          <h4 className="font-bold text-green-700">
            Why choose this seller?
          </h4>

          <ul className="mt-3 space-y-2 text-sm text-gray-700">

            <li>✅ 500+ Orders Completed</li>

            <li>✅ Top Rated Seller</li>

            <li>✅ 100% On-Time Delivery</li>

            <li>✅ Lifetime Support</li>

          </ul>

        </div>

      </div>

    </aside>
  );
}