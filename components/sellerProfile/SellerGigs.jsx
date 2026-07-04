// components/sellerProfile/SellerGigs.jsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  DollarSign,
  Eye,
  ShoppingBag,
  ExternalLink,
  Clock,
  Package,
  ChevronRight,
  Plus,
  Search,
  Grid3x3,
  LayoutList,
  AlertCircle,
  Sparkles,
} from "lucide-react";

// Mock gigs data
const mockGigs = [
  {
    id: "1",
    title: "Premium React Website Development",
    image: "/images/gig-1.jpg",
    category: "Web Development",
    rating: 4.9,
    reviews: 127,
    price: 350,
    orders: 38,
    views: 2847,
    status: "Active",
    createdAt: "2024-01-15",
    deliveryTime: "3 days",
    level: "Top Rated",
  },
  {
    id: "2",
    title: "Next.js Full Stack Application",
    image: "/images/gig-2.jpg",
    category: "Web Development",
    rating: 4.8,
    reviews: 89,
    price: 500,
    orders: 24,
    views: 2156,
    status: "Active",
    createdAt: "2024-02-01",
    deliveryTime: "5 days",
    level: "Pro",
  },
  {
    id: "3",
    title: "UI/UX Design for Mobile Apps",
    image: "/images/gig-3.jpg",
    category: "Design",
    rating: 4.7,
    reviews: 56,
    price: 280,
    orders: 15,
    views: 1890,
    status: "Paused",
    createdAt: "2024-01-28",
    deliveryTime: "2 days",
    level: "Rising Talent",
  },
  {
    id: "4",
    title: "Node.js REST API Development",
    image: "/images/gig-4.jpg",
    category: "Backend",
    rating: 0,
    reviews: 0,
    price: 400,
    orders: 0,
    views: 320,
    status: "Draft",
    createdAt: "2024-03-01",
    deliveryTime: "4 days",
    level: "New",
  },
  {
    id: "5",
    title: "WordPress E-commerce Development",
    image: "/images/gig-5.jpg",
    category: "Web Development",
    rating: 4.6,
    reviews: 43,
    price: 250,
    orders: 19,
    views: 1567,
    status: "Active",
    createdAt: "2024-02-15",
    deliveryTime: "3 days",
    level: "Top Rated",
  },
  {
    id: "6",
    title: "Mobile App UI/UX Design",
    image: "/images/gig-6.jpg",
    category: "Design",
    rating: 4.5,
    reviews: 34,
    price: 320,
    orders: 12,
    views: 1245,
    status: "Active",
    createdAt: "2024-02-20",
    deliveryTime: "2 days",
    level: "Rising Talent",
  },
];

export default function SellerGigs({ seller }) {
  const [viewAll, setViewAll] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  const allGigs = seller?.gigs || mockGigs;
  
  const filteredGigs = allGigs.filter((gig) => {
    const matchesStatus = filterStatus === "All" || gig.status === filterStatus;
    const matchesSearch = gig.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gig.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const displayedGigs = viewAll ? filteredGigs : filteredGigs.slice(0, 6);
  const totalGigs = filteredGigs.length;

  const getStatusBadge = (status) => {
    const config = {
      Active: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
      Paused: "bg-amber-500/10 text-amber-700 border-amber-200",
      Draft: "bg-gray-500/10 text-gray-700 border-gray-200",
      Archived: "bg-red-500/10 text-red-700 border-red-200",
    };
    return config[status] || config.Draft;
  };

  const getLevelBadge = (level) => {
    const config = {
      "Top Rated": "bg-purple-500/10 text-purple-700 border-purple-200",
      Pro: "bg-blue-500/10 text-blue-700 border-blue-200",
      "Rising Talent": "bg-cyan-500/10 text-cyan-700 border-cyan-200",
      New: "bg-gray-500/10 text-gray-700 border-gray-200",
    };
    return config[level] || config.New;
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "Active": return <Sparkles size={14} className="text-emerald-600" />;
      case "Paused": return <Clock size={14} className="text-amber-600" />;
      case "Draft": return <AlertCircle size={14} className="text-gray-600" />;
      default: return null;
    }
  };

  const statusOptions = ["All", "Active", "Paused", "Draft", "Archived"];

  // Calculate stats
  const totalViews = filteredGigs.reduce((sum, g) => sum + g.views, 0);
  const totalOrders = filteredGigs.reduce((sum, g) => sum + g.orders, 0);
  const avgRating = filteredGigs.filter(g => g.rating > 0).length > 0 
    ? (filteredGigs.reduce((sum, g) => sum + g.rating, 0) / filteredGigs.filter(g => g.rating > 0).length).toFixed(1)
    : "0.0";
  const activeGigs = filteredGigs.filter(g => g.status === "Active").length;

  if (totalGigs === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto w-full max-w-7xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg"
      >
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-600">
              <Package size={20} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">My Gigs</h2>
          </div>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
            0
          </span>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-8">
            <Package size={56} className="text-emerald-400" />
          </div>
          <h3 className="mt-6 text-xl font-semibold text-gray-900">No Gigs Yet</h3>
          <p className="mt-2 max-w-sm text-sm text-gray-500">
            You haven't created any gigs yet. Start offering your services to the world!
          </p>
          <Link
            href="/seller/create-gig"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/30"
          >
            <Plus size={18} />
            Create Your First Gig
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex w-full justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-7xl rounded-3xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-lg sm:p-6 lg:p-8"
      >
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-2.5 text-white shadow-lg shadow-emerald-500/25">
              <Package size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">My Gigs</h2>
              <p className="text-xs text-gray-500 sm:text-sm">Manage your service offerings</p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end">
            <span className="rounded-full bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 sm:px-4 sm:text-sm">
              {totalGigs} {totalGigs === 1 ? "Gig" : "Gigs"}
            </span>
            <Link
              href="/seller/create-gig"
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-700 hover:shadow-xl sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <Plus size={16} />
              New Gig
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col items-center gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {statusOptions.map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all sm:px-4 sm:py-1.5 ${
                  filterStatus === status
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Search */}
            <div className="relative flex-1 sm:flex-none">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search gigs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-1.5 pl-9 pr-4 text-sm outline-none transition-all focus:border-emerald-400 focus:bg-white focus:shadow-md sm:w-48 lg:w-56"
              />
            </div>

            {/* View Toggle */}
            <div className="flex rounded-xl border border-gray-200 bg-gray-50 p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`rounded-lg p-1.5 transition ${
                  viewMode === "grid"
                    ? "bg-white text-emerald-600 shadow-sm"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <Grid3x3 size={16} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`rounded-lg p-1.5 transition ${
                  viewMode === "list"
                    ? "bg-white text-emerald-600 shadow-sm"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <LayoutList size={16} />
              </button>
            </div>

            {filteredGigs.length > 6 && (
              <button
                onClick={() => setViewAll(!viewAll)}
                className="whitespace-nowrap text-xs font-medium text-emerald-600 transition hover:text-emerald-700 sm:text-sm"
              >
                {viewAll ? "Show Less" : `View All (${filteredGigs.length})`}
              </button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-3 text-center sm:p-4">
            <div className="flex items-center justify-center gap-1 text-[10px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
              <Eye size={14} />
              Total Views
            </div>
            <p className="mt-1 text-lg font-bold text-gray-900 sm:text-xl">{totalViews.toLocaleString()}</p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100/50 p-3 text-center sm:p-4">
            <div className="flex items-center justify-center gap-1 text-[10px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
              <ShoppingBag size={14} />
              Total Orders
            </div>
            <p className="mt-1 text-lg font-bold text-gray-900 sm:text-xl">{totalOrders}</p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100/50 p-3 text-center sm:p-4">
            <div className="flex items-center justify-center gap-1 text-[10px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
              <Star size={14} />
              Avg. Rating
            </div>
            <p className="mt-1 text-lg font-bold text-gray-900 sm:text-xl">{avgRating}</p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100/50 p-3 text-center sm:p-4">
            <div className="flex items-center justify-center gap-1 text-[10px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
              <Sparkles size={14} />
              Active Gigs
            </div>
            <p className="mt-1 text-lg font-bold text-emerald-600 sm:text-xl">{activeGigs}</p>
          </div>
        </div>

        {/* Gigs Grid/List */}
        <div className="mt-6">
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="wait">
                {displayedGigs.map((gig, idx) => (
                  <motion.div
                    key={gig.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:shadow-xl hover:-translate-y-1"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                      {gig.image ? (
                        <Image
                          src={gig.image}
                          alt={gig.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Package size={48} className="text-gray-300" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      
                      {/* Badges */}
                      <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                        <span
                          className={`flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-xs ${getStatusBadge(
                            gig.status
                          )}`}
                        >
                          {getStatusIcon(gig.status)}
                          {gig.status}
                        </span>
                        {gig.level && (
                          <span
                            className={`flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-xs ${getLevelBadge(
                              gig.level
                            )}`}
                          >
                            {gig.level}
                          </span>
                        )}
                      </div>

                      <Link
                        href={`/gig/${gig.id}`}
                        target="_blank"
                        className="absolute bottom-3 right-3 rounded-full bg-white p-2 opacity-0 shadow-lg transition-all group-hover:opacity-100 hover:scale-110"
                      >
                        <ExternalLink size={14} className="text-gray-700" />
                      </Link>
                    </div>

                    {/* Content */}
                    <div className="p-3 sm:p-4">
                      <Link href={`/gig/${gig.id}`}>
                        <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 transition hover:text-emerald-600 sm:text-base">
                          {gig.title}
                        </h3>
                      </Link>
                      <p className="mt-0.5 text-[10px] text-gray-500 sm:text-xs">{gig.category}</p>

                      {/* Rating & Delivery */}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {gig.rating > 0 ? (
                            <div className="flex items-center gap-1">
                              <Star size={14} className="fill-amber-400 text-amber-400" />
                              <span className="text-sm font-semibold text-gray-900">
                                {gig.rating}
                              </span>
                              <span className="text-[10px] text-gray-400 sm:text-xs">({gig.reviews})</span>
                            </div>
                          ) : (
                            <span className="text-[10px] text-gray-400 sm:text-xs">No reviews</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-gray-500 sm:text-xs">
                          <Clock size={12} />
                          {gig.deliveryTime}
                        </div>
                      </div>

                      {/* Stats & Price */}
                      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                        <div className="flex items-center gap-3 text-[10px] text-gray-500 sm:gap-4 sm:text-xs">
                          <span className="flex items-center gap-1 transition hover:text-emerald-600">
                            <Eye size={12} />
                            {gig.views.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1 transition hover:text-emerald-600">
                            <ShoppingBag size={12} />
                            {gig.orders}
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5 font-bold text-emerald-600">
                          <DollarSign size={14} />
                          {gig.price}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            // List View
            <div className="space-y-3">
              <AnimatePresence mode="wait">
                {displayedGigs.map((gig, idx) => (
                  <motion.div
                    key={gig.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-3 transition-all hover:shadow-lg hover:border-emerald-200 sm:flex-row sm:items-center sm:justify-between sm:p-4"
                  >
                    <div className="flex flex-1 items-center gap-3 sm:gap-4">
                      <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:h-16 sm:w-16">
                        {gig.image ? (
                          <Image
                            src={gig.image}
                            alt={gig.title}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Package size={20} className="text-gray-300 sm:size-6" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link href={`/gig/${gig.id}`}>
                          <h3 className="text-sm font-semibold text-gray-900 truncate transition hover:text-emerald-600 sm:text-base">
                            {gig.title}
                          </h3>
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-1 text-[10px] sm:gap-2 sm:text-xs">
                          <span className="text-gray-500">{gig.category}</span>
                          <span className="text-gray-300">•</span>
                          <div className="flex items-center gap-1">
                            <Star size={12} className="fill-amber-400 text-amber-400" />
                            <span className="font-semibold text-gray-900">
                              {gig.rating > 0 ? gig.rating : "—"}
                            </span>
                          </div>
                          <span className="text-gray-300">•</span>
                          <span className="flex items-center gap-1 text-gray-500">
                            <Clock size={12} />
                            {gig.deliveryTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end sm:gap-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold sm:px-2.5 sm:py-1 sm:text-xs ${getStatusBadge(
                            gig.status
                          )}`}
                        >
                          {getStatusIcon(gig.status)}
                          {gig.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5 font-bold text-emerald-600">
                        <DollarSign size={14} />
                        {gig.price}
                      </div>
                      <Link
                        href={`/gig/${gig.id}`}
                        target="_blank"
                        className="rounded-full p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
                      >
                        <ExternalLink size={14} className="sm:size-4" />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Load More */}
        {filteredGigs.length > 6 && !viewAll && (
          <div className="mt-6 text-center sm:mt-8">
            <button
              onClick={() => setViewAll(true)}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-gray-300 px-6 py-2.5 text-xs font-medium text-gray-600 transition-all hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-600 sm:px-8 sm:py-3 sm:text-sm"
            >
              Load All {filteredGigs.length} Gigs
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}