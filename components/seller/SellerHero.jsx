"use client";

import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function SellerHero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center bg-[#013914]">
      {/* Background Glow */}

      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-green-500/20 blur-[120px]" />

      <div className="absolute top-40 right-0 w-[400px] h-[400px] rounded-full bg-green-400/10 blur-[120px]" />

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-green-600/10 blur-[150px]" />

      {/* Grid Pattern */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}

          <div>
            {/* <span className="inline-flex items-center rounded-full border border-green-400/30 bg-green-500/10 px-5 py-2 text-green-300 font-medium backdrop-blur-md">

              🚀 Become a DevMarket Freelancer

            </span> */}

            <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Turn Your Skills
              <br />
              Into A<span className="text-green-400"> Successful Business</span>
            </h1>

            <p className="mt-8 text-xl text-green-100 leading-9 max-w-2xl">
              Join thousands of professionals earning online with DevMarket.
              Create your profile, publish your services and connect with
              clients from around the world.
            </p>

            {/* Buttons */}

            <div className="mt-12 flex flex-wrap gap-5">
              <Link
                href="/seller/create-gig"
                className="group bg-green-500 hover:bg-green-400 text-white px-10 py-5 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center gap-3 hover:scale-105 shadow-xl"
              >
                Create Your Profile
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition"
                />
              </Link>

              <button className="bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-xl text-white px-10 py-5 rounded-xl font-semibold flex items-center gap-3 transition-all">
                <PlayCircle size={22} />
                Watch Video
              </button>
            </div>

            {/* Features */}

            <div className="mt-12 flex flex-wrap gap-6 text-green-100">
              <div>✓ Free Profile</div>

              <div>✓ Secure Payments</div>

              <div>✓ Global Clients</div>
            </div>
          </div>

          {/* Right */}

          <div className="relative hidden lg:flex justify-center">
            <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 w-[430px] shadow-2xl">
              <h3 className="text-white text-3xl font-bold">
                Start Earning Today
              </h3>

              <p className="text-green-100 mt-4 leading-8">
                Publish your first service and reach millions of buyers.
              </p>

              <div className="space-y-5 mt-10">
                <div className="bg-white/10 rounded-xl p-5">
                  <p className="text-green-200">Monthly Earnings</p>

                  <h2 className="text-4xl font-bold text-white mt-2">
                    $12,500
                  </h2>
                </div>

                <div className="bg-white/10 rounded-xl p-5">
                  <p className="text-green-200">Active Orders</p>

                  <h2 className="text-4xl font-bold text-white mt-2">186</h2>
                </div>

                <div className="bg-white/10 rounded-xl p-5">
                  <p className="text-green-200">Seller Rating</p>

                  <h2 className="text-4xl font-bold text-yellow-300 mt-2">
                    ★ 4.9
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
            <h2 className="text-5xl font-bold text-green-400">5M+</h2>

            <p className="text-green-100 mt-3">Active Buyers</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
            <h2 className="text-5xl font-bold text-green-400">250K+</h2>

            <p className="text-green-100 mt-3">Freelancers</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
            <h2 className="text-5xl font-bold text-green-400">160+</h2>

            <p className="text-green-100 mt-3">Countries</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
            <h2 className="text-5xl font-bold text-green-400">24/7</h2>

            <p className="text-green-100 mt-3">Support</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-7 h-12 rounded-full border-2 border-green-300 flex justify-center">
          <div className="w-2 h-2 bg-green-300 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
