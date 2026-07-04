"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  PenTool,
  Smartphone,
  Globe,
  Palette,
  Megaphone,
  Video,
  Brain,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Modern websites & web apps",
    href: "/explore/web-development",
    icon: Code2,
  },
  {
    title: "UI / UX Design",
    desc: "Beautiful user experiences",
    href: "/explore/ui-ux",
    icon: PenTool,
  },
  {
    title: "Mobile Apps",
    desc: "Android & iOS development",
    href: "/explore/mobile",
    icon: Smartphone,
  },
  {
    title: "WordPress",
    desc: "Business websites",
    href: "/explore/wordpress",
    icon: Globe,
  },
];

const creative = [
  {
    title: "Graphic Design",
    href: "/explore/graphic-design",
    icon: Palette,
  },
  {
    title: "Digital Marketing",
    href: "/explore/marketing",
    icon: Megaphone,
  },
  {
    title: "Video Editing",
    href: "/explore/video",
    icon: Video,
  },
  {
    title: "AI Services",
    href: "/explore/ai",
    icon: Brain,
  },
];

const trending = [
  "Next.js",
  "React",
  "Logo Design",
  "SEO",
  "Shopify",
  "AI Chatbot",
  "WordPress",
  "Landing Page",
];

export default function MegaMenu({ open }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 25 }}
          transition={{ duration: 0.25 }}
          className="absolute left-0 top-full mt-4 w-full"
        >
          <div className="rounded-3xl border border-white/20 bg-white/95 backdrop-blur-2xl shadow-2xl overflow-hidden">

            <div className="grid lg:grid-cols-4">

              {/* Column 1 */}

              <div className="p-8 border-r">

                <h3 className="text-xl font-bold mb-6">
                  Development
                </h3>

                <div className="space-y-4">

                  {services.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="group flex gap-4 rounded-xl p-4 hover:bg-gray-50 transition"
                      >
                        <div className="h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                          <Icon
                            size={22}
                            className="text-emerald-600"
                          />
                        </div>

                        <div>
                          <h4 className="font-semibold group-hover:text-emerald-600">
                            {item.title}
                          </h4>

                          <p className="text-sm text-gray-500 mt-1">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Column 2 */}

              <div className="p-8 border-r">

                <h3 className="text-xl font-bold mb-6">
                  Creative Services
                </h3>

                <div className="space-y-3">

                  {creative.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-gray-50 transition"
                      >
                        <Icon
                          size={20}
                          className="text-indigo-600"
                        />

                        <span className="font-medium">
                          {item.title}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Column 3 */}

              <div className="p-8 border-r">

                <h3 className="text-xl font-bold mb-6">
                  Trending Searches
                </h3>

                <div className="flex flex-wrap gap-3">

                  {trending.map((item) => (
                    <button
                      key={item}
                      className="rounded-full border px-4 py-2 text-sm hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition"
                    >
                      {item}
                    </button>
                  ))}

                </div>

              </div>

              {/* Column 4 */}

              <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-green-500 to-teal-600 p-8 text-white">

                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

                <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-black/10 blur-xl" />

                <div className="relative z-10">

                  <span className="inline-flex rounded-full bg-white/20 px-4 py-1 text-sm">
                    Featured
                  </span>

                  <h2 className="mt-5 text-3xl font-bold leading-tight">
                    Hire Top Freelancers For Your Next Project
                  </h2>

                  <p className="mt-4 text-white/90">
                    Discover talented professionals ready to build
                    websites, apps, branding, AI solutions, and much
                    more.
                  </p>

                  <button className="mt-8 flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-emerald-700 hover:scale-105 transition">
                    Explore Marketplace
                    <ArrowRight size={18} />
                  </button>

                </div>

              </div>

            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}