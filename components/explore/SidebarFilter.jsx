"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DollarSign,
  Star,
  Clock,
  BadgeCheck,
  RotateCcw,
  Filter,
  X,
  ChevronDown,
  ChevronUp,
  Users,
  Award,
  Sparkles,
  Search,
  SlidersHorizontal,
  Globe,
  Shield,
  Zap,
} from "lucide-react";

export default function SidebarFilter({ onFilterChange, initialFilters = {} }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [filters, setFilters] = useState({
    budget: [5, 500],
    rating: "Any",
    delivery: "Any",
    sellerLevel: "Any",
    online: false,
    pro: false,
    verified: false,
    location: "Any",
    englishLevel: "Any",
  });
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  // Count active filters
  useEffect(() => {
    let count = 0;
    if (filters.rating !== "Any") count++;
    if (filters.delivery !== "Any") count++;
    if (filters.sellerLevel !== "Any") count++;
    if (filters.online) count++;
    if (filters.pro) count++;
    if (filters.verified) count++;
    if (filters.location !== "Any") count++;
    if (filters.englishLevel !== "Any") count++;
    setActiveFiltersCount(count);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  const clearFilters = () => {
    const resetFilters = {
      budget: [5, 500],
      rating: "Any",
      delivery: "Any",
      sellerLevel: "Any",
      online: false,
      pro: false,
      verified: false,
      location: "Any",
      englishLevel: "Any",
    };
    setFilters(resetFilters);
    if (onFilterChange) {
      onFilterChange(resetFilters);
    }
  };

  const FilterSection = ({ title, icon: Icon, children, defaultOpen = true }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
      <div className="border-b border-gray-100 last:border-0 py-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between text-left"
        >
          <div className="flex items-center gap-2">
            {Icon && <Icon size={18} className="text-black" />}
            <span className="font-semibold text-black">{title}</span>
          </div>
          {isOpen ? (
            <ChevronUp size={18} className="text-black" />
          ) : (
            <ChevronDown size={18} className="text-black" />
          )}
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-3"
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const RatingOption = ({ value, label, stars }) => (
    <button
      onClick={() => handleFilterChange("rating", value)}
      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
        filters.rating === value
          ? "bg-emerald-50 text-black font-semibold"
          : "text-black hover:bg-gray-50"
      }`}
    >
      <div className="flex items-center">
        {stars.map((filled, i) => (
          <Star
            key={i}
            size={14}
            className={filled ? "fill-amber-400 text-amber-400" : "text-gray-300"}
          />
        ))}
      </div>
      <span>{label}</span>
    </button>
  );

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="sticky top-24 rounded-2xl border border-gray-200 bg-white shadow-lg"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 p-5">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg bg-emerald-50 p-2">
            <SlidersHorizontal size={18} className="text-emerald-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-black">Filters</h2>
            {activeFiltersCount > 0 && (
              <span className="text-xs text-black">
                {activeFiltersCount} active
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-emerald-600 transition hover:bg-emerald-50"
            >
              <RotateCcw size={14} />
              Reset
            </button>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="rounded-lg p-1.5 text-black transition hover:bg-gray-100"
          >
            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-5"
          >
            {/* Budget */}
            <FilterSection title="Budget" icon={DollarSign}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-black">Min: ${filters.budget[0]}</span>
                  <span className="text-sm text-black">Max: ${filters.budget[1]}</span>
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min="5"
                    max="1000"
                    value={filters.budget[1]}
                    onChange={(e) => {
                      const newBudget = [filters.budget[0], parseInt(e.target.value)];
                      handleFilterChange("budget", newBudget);
                    }}
                    className="w-full accent-emerald-600 h-1.5 rounded-lg appearance-none cursor-pointer bg-gray-200"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={filters.budget[0]}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 0;
                      handleFilterChange("budget", [val, filters.budget[1]]);
                    }}
                    className="w-1/2 rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-black outline-none focus:border-emerald-400"
                    placeholder="Min"
                  />
                  <input
                    type="number"
                    value={filters.budget[1]}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 0;
                      handleFilterChange("budget", [filters.budget[0], val]);
                    }}
                    className="w-1/2 rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-black outline-none focus:border-emerald-400"
                    placeholder="Max"
                  />
                </div>
              </div>
            </FilterSection>

            {/* Rating */}
            <FilterSection title="Rating" icon={Star}>
              <div className="space-y-1">
                <RatingOption value="Any" label="Any" stars={[false, false, false, false, false]} />
                <RatingOption value="5" label="5 Stars" stars={[true, true, true, true, true]} />
                <RatingOption value="4" label="4+ Stars" stars={[true, true, true, true, false]} />
                <RatingOption value="3" label="3+ Stars" stars={[true, true, true, false, false]} />
              </div>
            </FilterSection>

            {/* Delivery Time */}
            <FilterSection title="Delivery Time" icon={Clock}>
              <div className="space-y-1">
                {["Any", "24 Hours", "3 Days", "7 Days", "14 Days"].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleFilterChange("delivery", option)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                      filters.delivery === option
                        ? "bg-emerald-50 text-black font-semibold"
                        : "text-black hover:bg-gray-50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </FilterSection>

            {/* Seller Level */}
            <FilterSection title="Seller Level" icon={BadgeCheck}>
              <div className="space-y-1">
                {["Any", "Level 1", "Level 2", "Top Rated", "Pro"].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleFilterChange("sellerLevel", option)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                      filters.sellerLevel === option
                        ? "bg-emerald-50 text-black font-semibold"
                        : "text-black hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {option === "Top Rated" && <Award size={14} className="text-emerald-600" />}
                      {option === "Pro" && <Sparkles size={14} className="text-purple-600" />}
                      {option}
                    </div>
                  </button>
                ))}
              </div>
            </FilterSection>

            {/* Location */}
            <FilterSection title="Location" icon={Globe}>
              <div className="space-y-1">
                {["Any", "United States", "United Kingdom", "Canada", "Australia", "India", "Pakistan"].map(
                  (option) => (
                    <button
                      key={option}
                      onClick={() => handleFilterChange("location", option)}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                        filters.location === option
                          ? "bg-emerald-50 text-black font-semibold"
                          : "text-black hover:bg-gray-50"
                      }`}
                    >
                      {option}
                    </button>
                  )
                )}
              </div>
            </FilterSection>

            {/* English Level */}
            <FilterSection title="English Level" icon={Search}>
              <div className="space-y-1">
                {["Any", "Native", "Fluent", "Professional", "Basic"].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleFilterChange("englishLevel", option)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                      filters.englishLevel === option
                        ? "bg-emerald-50 text-black font-semibold"
                        : "text-black hover:bg-gray-50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </FilterSection>

            {/* Toggle Options */}
            <FilterSection title="More Filters" icon={Zap}>
              <div className="space-y-3">
                <label className="flex cursor-pointer items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-black">
                    <Users size={16} className="text-black" />
                    Online Sellers
                  </span>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={filters.online}
                      onChange={() => handleFilterChange("online", !filters.online)}
                      className="sr-only"
                    />
                    <div
                      className={`h-6 w-11 rounded-full transition ${
                        filters.online ? "bg-emerald-600" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`h-5 w-5 rounded-full bg-white shadow-md transition ${
                          filters.online ? "translate-x-5" : "translate-x-0.5"
                        } mt-0.5`}
                      />
                    </div>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-black">
                    <Shield size={16} className="text-black" />
                    Pro Services
                  </span>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={filters.pro}
                      onChange={() => handleFilterChange("pro", !filters.pro)}
                      className="sr-only"
                    />
                    <div
                      className={`h-6 w-11 rounded-full transition ${
                        filters.pro ? "bg-purple-600" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`h-5 w-5 rounded-full bg-white shadow-md transition ${
                          filters.pro ? "translate-x-5" : "translate-x-0.5"
                        } mt-0.5`}
                      />
                    </div>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-black">
                    <BadgeCheck size={16} className="text-black" />
                    Verified Only
                  </span>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={filters.verified}
                      onChange={() => handleFilterChange("verified", !filters.verified)}
                      className="sr-only"
                    />
                    <div
                      className={`h-6 w-11 rounded-full transition ${
                        filters.verified ? "bg-emerald-600" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`h-5 w-5 rounded-full bg-white shadow-md transition ${
                          filters.verified ? "translate-x-5" : "translate-x-0.5"
                        } mt-0.5`}
                      />
                    </div>
                  </div>
                </label>
              </div>
            </FilterSection>

            {/* Apply Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onFilterChange && onFilterChange(filters)}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:shadow-xl"
            >
              Apply Filters
              {activeFiltersCount > 0 && (
                <span className="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                  {activeFiltersCount}
                </span>
              )}
            </motion.button>

            <button
              onClick={clearFilters}
              className="mt-2 w-full rounded-xl border border-gray-200 bg-white py-3 font-semibold text-black transition hover:bg-gray-50"
            >
              Clear All Filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}