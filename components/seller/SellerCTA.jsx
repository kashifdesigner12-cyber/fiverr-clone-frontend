"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function SellerCTA() {
  return (
    <section className="relative overflow-hidden py-28 bg-white">

      {/* Background Decorations */}

      <div className="absolute -top-32 -left-32 w-72 h-72 rounded-full bg-green-100 blur-3xl opacity-70" />

      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-green-200 blur-3xl opacity-60" />

      <div className="max-w-7xl mx-auto px-6">

        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-[#013914] via-green-700 to-green-600 p-10 lg:p-16">

          {/* Floating Circles */}

          <div className="absolute top-8 right-10 w-32 h-32 rounded-full bg-white/10 blur-xl" />

          <div className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-14 items-center">

            {/* Left */}

            <div>

              <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-5 py-2 rounded-full text-green-100 font-semibold">

                <Sparkles size={18} />

                Join DevMarket Today

              </span>

              <h2 className="mt-8 text-5xl lg:text-6xl font-bold text-white leading-tight">

                Turn Your Skills
                <br />

                Into A Successful
                <br />

                Freelance Career

              </h2>

              <p className="mt-8 text-green-100 text-lg leading-8 max-w-xl">

                Join thousands of freelancers already earning online.
                Create your professional profile, publish your first
                service and start working with clients worldwide.

              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-10">

                {[
                  "Free Profile Creation",
                  "Secure Payments",
                  "Global Clients",
                  "24/7 Support",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3 text-white"
                  >

                    <CheckCircle2
                      className="text-green-300"
                      size={20}
                    />

                    <span>{item}</span>

                  </div>

                ))}

              </div>

            </div>

            {/* Right */}

            <div className="flex flex-col items-center">

              <div className="bg-white rounded-3xl p-10 w-full max-w-md shadow-2xl">

                <h3 className="text-3xl font-bold text-gray-900">

                  Ready To Sell?

                </h3>

                <p className="mt-4 text-gray-600 leading-7">

                  It only takes a few minutes to create your seller
                  profile and publish your first gig.

                </p>

                <Link
                  href="/seller/create-gig"
                  className="mt-8 flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  Create Your Profile

                  <ArrowRight size={20} />

                </Link>

                <button className="mt-4 w-full border border-gray-300 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">

                  Learn More

                </button>

                <div className="mt-8 border-t pt-8 grid grid-cols-3 text-center">

                  <div>

                    <h4 className="text-3xl font-bold text-green-600">

                      250K+

                    </h4>

                    <p className="text-sm text-gray-500 mt-1">

                      Sellers

                    </p>

                  </div>

                  <div>

                    <h4 className="text-3xl font-bold text-green-600">

                      5M+

                    </h4>

                    <p className="text-sm text-gray-500 mt-1">

                      Buyers

                    </p>

                  </div>

                  <div>

                    <h4 className="text-3xl font-bold text-green-600">

                      160+

                    </h4>

                    <p className="text-sm text-gray-500 mt-1">

                      Countries

                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}