"use client";

import Image from "next/image";
import {
  BadgeCheck,
  Star,
  Clock3,
  Globe,
  MapPin,
  MessageCircle,
} from "lucide-react";

export default function SellerCard() {
  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
      {/* Heading */}

      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        Meet Your Seller
      </h2>

      {/* Top */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="flex items-center gap-5">
          <div className="relative">
            <Image
              src="/avatar.png"
              alt="Seller"
              width={90}
              height={90}
              className="rounded-full border-4 border-green-100"
            />

            <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-white"></span>
          </div>

          <div>
            <h3 className="text-2xl font-bold">Kashif Studio</h3>

            <div className="flex items-center gap-2 mt-2 text-green-600">
              <BadgeCheck size={18} />

              <span className="font-semibold">Top Rated Seller</span>
            </div>

            <div className="flex items-center gap-2 mt-3">
              <Star size={18} className="fill-yellow-400 text-yellow-400" />

              <span className="font-semibold">4.9</span>

              <span className="text-gray-500">(1,284 Reviews)</span>
            </div>
          </div>
        </div>

        <button className="rounded-xl bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700 hover:shadow-xl flex items-center justify-center gap-2">
          <MessageCircle size={20} />
          Contact Seller
        </button>
      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="rounded-2xl bg-gray-50 p-5">
          <p className="text-gray-500">From</p>

          <div className="flex items-center gap-2 mt-2">
            <MapPin className="text-green-600" size={18} />

            <span className="font-semibold">Pakistan</span>
          </div>
        </div>

        <div className="rounded-2xl bg-gray-50 p-5">
          <p className="text-gray-500">Member Since</p>

          <h4 className="font-semibold mt-2">January 2020</h4>
        </div>

        <div className="rounded-2xl bg-gray-50 p-5">
          <p className="text-gray-500">Avg. Response Time</p>

          <div className="flex items-center gap-2 mt-2">
            <Clock3 size={18} className="text-green-600" />

            <span className="font-semibold">1 Hour</span>
          </div>
        </div>

        <div className="rounded-2xl bg-gray-50 p-5">
          <p className="text-gray-500">Languages</p>

          <div className="flex items-center gap-2 mt-2">
            <Globe size={18} className="text-green-600" />

            <span className="font-semibold">English, Urdu</span>
          </div>
        </div>
      </div>

      {/* About */}

      <div className="mt-10">
        <h3 className="text-2xl font-bold mb-5">About Seller</h3>

        <p className="leading-8 text-gray-600">
          I am a professional Full Stack Web Developer with more than 5 years of
          experience building modern web applications, business websites, SaaS
          platforms and eCommerce solutions. My goal is to deliver high-quality,
          scalable and responsive applications that help businesses grow online.
        </p>
      </div>

      {/* Skills */}

      <div className="mt-10">
        <h3 className="text-2xl font-bold mb-5">Skills</h3>

        <div className="flex flex-wrap gap-3">
          {[
            "Next.js",
            "React",
            "Node.js",
            "Express",
            "MongoDB",
            "Tailwind CSS",
            "API Integration",
            "JavaScript",
            "SEO",
            "Responsive Design",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-green-100 px-5 py-2 text-green-700 font-medium transition hover:bg-green-600 hover:text-white cursor-pointer"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Stats */}

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="rounded-2xl border p-6 text-center">
          <h3 className="text-4xl font-bold text-green-600">500+</h3>

          <p className="text-gray-500 mt-2">Orders Completed</p>
        </div>

        <div className="rounded-2xl border p-6 text-center">
          <h3 className="text-4xl font-bold text-green-600">98%</h3>

          <p className="text-gray-500 mt-2">Positive Reviews</p>
        </div>

        <div className="rounded-2xl border p-6 text-center">
          <h3 className="text-4xl font-bold text-green-600">24/7</h3>

          <p className="text-gray-500 mt-2">Support</p>
        </div>
      </div>
    </section>
  );
}
