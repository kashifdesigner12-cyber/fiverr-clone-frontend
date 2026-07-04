"use client";

import Link from "next/link";
import {
  FaTiktok,
  FaInstagram,
  FaLinkedin,
  FaFacebook,
  FaPinterest,
  FaXTwitter,
  FaGlobe,
  FaUniversalAccess,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Left */}
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="text-5xl font-bold text-gray-800 tracking-tight"
            >
              Dev<span className="text-green-500">Market.</span>
            </Link>

            <span className="text-gray-500 text-lg">
              © DevMarket International Ltd. 2026
            </span>
          </div>

          {/* Right */}
          <div className="flex items-center gap-6">

            <Link href="#" className="text-gray-600 hover:text-black transition">
              <FaTiktok size={20} />
            </Link>

            <Link href="#" className="text-gray-600 hover:text-black transition">
              <FaInstagram size={20} />
            </Link>

            <Link href="#" className="text-gray-600 hover:text-black transition">
              <FaLinkedin size={20} />
            </Link>

            <Link href="#" className="text-gray-600 hover:text-black transition">
              <FaFacebook size={20} />
            </Link>

            <Link href="#" className="text-gray-600 hover:text-black transition">
              <FaPinterest size={20} />
            </Link>

            <Link href="#" className="text-gray-600 hover:text-black transition">
              <FaXTwitter size={20} />
            </Link>

            <span className="text-gray-300 text-xl">•</span>

            <button className="flex items-center gap-2 text-gray-700 hover:text-black">
              <FaGlobe size={18} />
              <span className="font-medium">English</span>
            </button>

            <button className="font-medium text-gray-700 hover:text-black">
              Rs PKR
            </button>

            <button className="text-gray-700 hover:text-black">
              <FaUniversalAccess size={22} />
            </button>

          </div>

        </div>
      </div>
    </footer>
  );
}