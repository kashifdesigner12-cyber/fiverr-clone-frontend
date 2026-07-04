"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Sparkles,
  TrendingUp,
  Star,
  Briefcase,
  Users,
  Clock,
  ArrowRight,
  Zap,
  Code,
  Palette,
  Globe,
  PenTool,
  Mic,
  Video,
  Database,
  X,
} from "lucide-react";

const suggestions = [
  "Website Development",
  "WordPress",
  "Logo Design",
  "SEO",
  "Video Editing",
  "UI UX Design",
  "Mobile App",
  "Content Writing",
  "Digital Marketing",
  "Social Media Manager",
  "Graphic Design",
  "Data Entry",
  "Virtual Assistant",
  "Translation",
  "Photography",
];

const popularTags = [
  { label: "Website", icon: Globe },
  { label: "Logo Design", icon: Palette },
  { label: "SEO", icon: Search },
  { label: "WordPress", icon: Code },
  { label: "Video Editing", icon: Video },
  { label: "Writing", icon: PenTool },
];

const stats = [
  { icon: Users, value: "10K+", label: "Active Freelancers" },
  { icon: Briefcase, value: "50K+", label: "Completed Projects" },
  { icon: Star, value: "4.8/5", label: "Average Rating" },
  { icon: Clock, value: "24/7", label: "Support Available" },
];

export default function ExploreHero() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  const filteredSuggestions = suggestions.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearch = () => {
    if (!search.trim()) return;
    router.push(`/explore?search=${encodeURIComponent(search)}`);
    setSearch("");
    setIsFocused(false);
  };

  const handleSuggestionClick = (item) => {
    setSearch(item);
    router.push(`/explore?search=${encodeURIComponent(item)}`);
    setSearch("");
    setIsFocused(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedSuggestion((prev) =>
        prev < filteredSuggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedSuggestion((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter" && selectedSuggestion >= 0) {
      e.preventDefault();
      handleSuggestionClick(filteredSuggestions[selectedSuggestion]);
    } else if (e.key === "Escape") {
      setIsFocused(false);
      setSelectedSuggestion(-1);
    }
  };

  // Close suggestions on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#013914] via-[#014d1a] to-[#013914] py-16 sm:py-20 lg:py-28">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-400/5 blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 px-4 py-2 rounded-full text-sm mb-6"
            >
              <Sparkles size={16} className="text-emerald-400" />
              <span className="text-emerald-100">Discover Top Freelance Services</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
            >
              Find the best
              <span className="block bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
                freelance services
              </span>
              for your business.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-base sm:text-lg text-emerald-100/80 leading-relaxed"
            >
              Hire trusted professionals for websites, mobile apps,
              graphic design, SEO, marketing and much more.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="flex items-center gap-2">
                    <div className="rounded-full bg-emerald-500/20 p-2">
                      <Icon size={16} className="text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{stat.value}</p>
                      <p className="text-[10px] text-emerald-200/70">{stat.label}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Content - Search Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
              {/* Search Box */}
              <div className="relative" ref={suggestionsRef}>
                <div className="flex items-center bg-white rounded-2xl overflow-hidden shadow-2xl shadow-black/20">
                  <div className="pl-4">
                    <Search size={20} className="text-gray-400" />
                  </div>
                  <input
                    ref={inputRef}
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setIsFocused(true);
                      setSelectedSuggestion(-1);
                    }}
                    onFocus={() => setIsFocused(true)}
                    onKeyDown={handleKeyDown}
                    placeholder="What service are you looking for?"
                    className="flex-1 px-3 py-4 sm:py-5 text-black text-sm sm:text-base placeholder:text-gray-400 outline-none"
                  />
                  {search && (
                    <button
                      onClick={() => {
                        setSearch("");
                        setIsFocused(false);
                        inputRef.current?.focus();
                      }}
                      className="p-2 text-gray-400 hover:text-gray-600 transition"
                    >
                      <X size={18} />
                    </button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSearch}
                    className="bg-emerald-600 hover:bg-emerald-700 px-6 sm:px-8 py-4 sm:py-5 transition flex items-center justify-center text-white font-semibold gap-2"
                  >
                    <Search size={20} />
                    <span className="hidden sm:inline">Search</span>
                  </motion.button>
                </div>

                {/* Suggestions Dropdown */}
                <AnimatePresence>
                  {isFocused && search && filteredSuggestions.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 max-h-72 overflow-y-auto"
                    >
                      {filteredSuggestions.map((item, index) => (
                        <motion.button
                          key={item}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.03 }}
                          onClick={() => handleSuggestionClick(item)}
                          onMouseEnter={() => setSelectedSuggestion(index)}
                          className={`w-full text-left px-6 py-3.5 text-gray-800 transition flex items-center gap-3 ${
                            selectedSuggestion === index
                              ? "bg-emerald-50 text-emerald-700"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          <Search size={14} className="text-gray-400" />
                          <span>{item}</span>
                          {selectedSuggestion === index && (
                            <ArrowRight size={14} className="ml-auto text-emerald-600" />
                          )}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Popular Tags */}
              <div className="mt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-emerald-200/70 text-sm font-medium mr-2">
                    <Zap size={14} className="inline mr-1" />
                    Popular:
                  </span>
                  {popularTags.map((tag, index) => {
                    const Icon = tag.icon;
                    return (
                      <motion.button
                        key={tag.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => router.push(`/explore?search=${tag.label}`)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 text-emerald-100/80 text-sm hover:bg-white hover:text-[#013914] transition-all duration-300"
                      >
                        <Icon size={12} />
                        {tag.label}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Trust Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 flex items-center gap-4 text-emerald-200/60 text-xs"
              >
                <div className="flex items-center gap-1">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  <span>4.8/5 from 10K+ reviews</span>
                </div>
                <div className="w-px h-4 bg-emerald-500/20" />
                <div className="flex items-center gap-1">
                  <Users size={12} />
                  <span>Trusted by 50K+ businesses</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}