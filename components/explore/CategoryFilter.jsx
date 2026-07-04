"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutGrid,
  Code2,
  Palette,
  Globe,
  Search,
  PenSquare,
  Megaphone,
  Video,
  Sparkles,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

const categories = [
  {
    name: "All",
    icon: LayoutGrid,
    count: "1,200+",
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    name: "Web Development",
    icon: Code2,
    count: "340+",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    name: "Design",
    icon: Palette,
    count: "280+",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    name: "WordPress",
    icon: Globe,
    count: "190+",
    color: "from-cyan-500 to-cyan-600",
    bgColor: "bg-cyan-50",
    iconColor: "text-cyan-600",
  },
  {
    name: "SEO",
    icon: Search,
    count: "170+",
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    name: "Writing",
    icon: PenSquare,
    count: "150+",
    color: "from-pink-500 to-pink-600",
    bgColor: "bg-pink-50",
    iconColor: "text-pink-600",
  },
  {
    name: "Marketing",
    icon: Megaphone,
    count: "210+",
    color: "from-red-500 to-red-600",
    bgColor: "bg-red-50",
    iconColor: "text-red-600",
  },
  {
    name: "Video",
    icon: Video,
    count: "120+",
    color: "from-indigo-500 to-indigo-600",
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
];

export default function CategoryFilter() {
  const [active, setActive] = useState("All");
  const [isHovered, setIsHovered] = useState(null);

  const activeCategory = categories.find(cat => cat.name === active);

  return (
    <section className="bg-gradient-to-b from-white to-gray-50/50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                <Sparkles size={12} />
                Explore Services
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Browse Categories
            </h2>
            <p className="text-gray-500 mt-1.5 text-sm sm:text-base">
              Discover professional freelance services across multiple categories
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-gray-100 px-4 py-2">
              <TrendingUp size={16} className="text-emerald-600" />
              <span className="text-sm font-medium text-gray-700">
                {categories.length} Categories
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-700 hover:shadow-xl"
            >
              View All
              <ChevronRight size={16} />
            </motion.button>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = active === category.name;
            const isHoveredState = isHovered === category.name;

            return (
              <motion.button
                key={category.name}
                onClick={() => setActive(category.name)}
                onMouseEnter={() => setIsHovered(category.name)}
                onMouseLeave={() => setIsHovered(null)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  relative flex items-center gap-3 rounded-2xl border-2 p-4 transition-all duration-300
                  ${isActive 
                    ? `border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-500/10` 
                    : `border-gray-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50`
                  }
                `}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-emerald-500"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <div className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-75" />
                  </motion.div>
                )}

                {/* Icon */}
                <div className={`
                  flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300
                  ${isActive 
                    ? `bg-gradient-to-br ${category.color} text-white shadow-lg` 
                    : `${category.bgColor} ${category.iconColor} group-hover:scale-110`
                  }
                `}>
                  <Icon size={22} />
                </div>

                {/* Content */}
                <div className="flex-1 text-left min-w-0">
                  <p className={`
                    font-semibold truncate transition-colors
                    ${isActive ? "text-emerald-700" : "text-gray-900"}
                  `}>
                    {category.name}
                  </p>
                  <p className={`
                    text-xs transition-colors
                    ${isActive ? "text-emerald-600/80" : "text-gray-500"}
                  `}>
                    {category.count} Services
                  </p>
                </div>

                {/* Hover Arrow */}
                {isHoveredState && !isActive && (
                  <motion.div
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="absolute -right-2 top-1/2 -translate-y-1/2"
                  >
                    <div className="h-2 w-2 rotate-45 border-r-2 border-t-2 border-emerald-400" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Active Category Results */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm"
          >
            <div className="flex items-center gap-4">
              {activeCategory && (
                <div className={`
                  flex h-12 w-12 items-center justify-center rounded-xl
                  ${activeCategory.bgColor} ${activeCategory.iconColor}
                `}>
                  <activeCategory.icon size={24} />
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Showing results for:
                  <span className="text-emerald-600 ml-2">
                    {active}
                  </span>
                </h3>
                <p className="text-sm text-gray-500">
                  {activeCategory?.count} services available in this category
                </p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition-all hover:bg-emerald-700 hover:shadow-lg"
            >
              Explore {active}
              <ChevronRight size={16} />
            </motion.button>
          </motion.div>
        </AnimatePresence>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          <div className="rounded-xl bg-white p-3 text-center shadow-sm border border-gray-100">
            <p className="text-lg font-bold text-gray-900">10K+</p>
            <p className="text-[10px] text-gray-500">Active Gigs</p>
          </div>
          <div className="rounded-xl bg-white p-3 text-center shadow-sm border border-gray-100">
            <p className="text-lg font-bold text-gray-900">4.8</p>
            <p className="text-[10px] text-gray-500">Avg. Rating</p>
          </div>
          <div className="rounded-xl bg-white p-3 text-center shadow-sm border border-gray-100">
            <p className="text-lg font-bold text-gray-900">50K+</p>
            <p className="text-[10px] text-gray-500">Orders</p>
          </div>
          <div className="hidden sm:block rounded-xl bg-white p-3 text-center shadow-sm border border-gray-100">
            <p className="text-lg font-bold text-gray-900">100+</p>
            <p className="text-[10px] text-gray-500">Countries</p>
          </div>
          <div className="hidden lg:block rounded-xl bg-white p-3 text-center shadow-sm border border-gray-100">
            <p className="text-lg font-bold text-gray-900">24/7</p>
            <p className="text-[10px] text-gray-500">Support</p>
          </div>
          <div className="hidden lg:block rounded-xl bg-white p-3 text-center shadow-sm border border-gray-100">
            <p className="text-lg font-bold text-gray-900">100%</p>
            <p className="text-[10px] text-gray-500">Secure</p>
          </div>
        </div>
      </div>
    </section>
  );
}