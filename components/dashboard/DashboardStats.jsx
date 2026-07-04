"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DollarSign,
  BriefcaseBusiness,
  ShoppingCart,
  MessageCircle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Award,
  Clock,
  Zap,
  Eye,
  ThumbsUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Earnings",
    value: "$4,820",
    change: "+18.4%",
    changeType: "up",
    subtitle: "Compared to last month",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50",
    progress: 72,
    target: "$8,000",
    period: "This Month",
  },
  {
    title: "Active Gigs",
    value: "12",
    change: "+2",
    changeType: "up",
    subtitle: "Currently live",
    icon: BriefcaseBusiness,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    progress: 60,
    target: "20",
    period: "This Month",
  },
  {
    title: "Completed Orders",
    value: "38",
    change: "+9%",
    changeType: "up",
    subtitle: "Delivered this month",
    icon: ShoppingCart,
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-50",
    progress: 85,
    target: "50",
    period: "This Month",
  },
  {
    title: "Unread Messages",
    value: "16",
    change: "+4",
    changeType: "down",
    subtitle: "Need your response",
    icon: MessageCircle,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50",
    progress: 40,
    target: "5",
    period: "This Month",
  },
];

// Additional stats for detailed view
const detailedStats = [
  { label: "Total Views", value: "2,847", change: "+12.5%", icon: Eye, color: "text-blue-500" },
  { label: "Conversion Rate", value: "3.2%", change: "+0.8%", icon: TrendingUp, color: "text-emerald-500" },
  { label: "Avg. Rating", value: "4.9", change: "+0.2", icon: ThumbsUp, color: "text-amber-500" },
  { label: "Response Time", value: "1.2hrs", change: "-0.5hrs", icon: Clock, color: "text-purple-500" },
];

// Counter animation hook
const useCounter = (target, duration = 2000, prefix = "", suffix = "") => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const start = 0;
    const end = typeof target === 'number' ? target : parseFloat(target.replace(/[^0-9.-]+/g, ""));
    const increment = end / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration, isVisible]);

  return { count, ref, isVisible };
};

export default function DashboardStats() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedStat, setSelectedStat] = useState(null);

  // Animate progress bars on mount
  const [progressValues, setProgressValues] = useState(stats.map(() => 0));

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgressValues(stats.map(s => s.progress));
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const StatCard = ({ stat, index }) => {
    const Icon = stat.icon;
    const isHovered = hoveredIndex === index;
    const progressValue = progressValues[index] || 0;
    const { count, ref } = useCounter(
      typeof stat.value === 'string' && stat.value.startsWith('$') 
        ? parseInt(stat.value.replace(/[^0-9]/g, '')) 
        : parseInt(stat.value) || 0,
      2000,
      stat.value.startsWith('$') ? '$' : '',
      ''
    );

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        onMouseEnter={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
        onClick={() => setSelectedStat(selectedStat === index ? null : index)}
        className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-500/5 cursor-pointer"
      >
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-white to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        {/* Decorative Circle */}
        <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-emerald-500/5 to-teal-500/5 transition-all duration-500 group-hover:scale-150" />

        {/* Top Section */}
        <div className="relative flex items-start justify-between">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-sm font-medium text-gray-500">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {stat.title}
            </p>
            
            <motion.h2
              key={stat.value}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              {stat.value.startsWith('$') ? '$' : ''}
              {stat.value.startsWith('$') ? count : stat.value}
              {!stat.value.startsWith('$') && stat.value.includes('%') ? '%' : ''}
            </motion.h2>
          </div>

          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg transition-all duration-300 group-hover:shadow-xl`}
          >
            <Icon size={26} className="relative z-10" />
            <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="relative mt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                  stat.changeType === "up"
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {stat.changeType === "up" ? (
                  <TrendingUp size={12} />
                ) : (
                  <ArrowDownRight size={12} />
                )}
                {stat.change}
              </div>
              <span className="text-xs text-gray-400">{stat.period}</span>
            </div>

            <motion.div
              animate={{ x: isHovered ? 5 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowUpRight
                size={18}
                className={`text-gray-400 transition-all duration-300 ${
                  isHovered ? "text-emerald-500" : ""
                }`}
              />
            </motion.div>
          </div>

          <p className="mt-1.5 text-xs text-gray-500">{stat.subtitle}</p>

          {/* Progress Bar */}
          <div className="mt-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-gray-700">Progress</span>
              <span className="font-medium text-gray-500">{stat.progress}%</span>
            </div>
            <div className="relative h-1.5 overflow-hidden rounded-full bg-gray-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressValue}%` }}
                transition={{ duration: 1.2, delay: 0.5 + index * 0.1 }}
                className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${stat.color}`}
              />
              {/* Glow effect */}
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-400/20 to-transparent blur-sm"
                style={{ width: `${progressValue}%` }}
              />
            </div>
          </div>

          {/* Target Info */}
          <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Zap size={12} className="text-emerald-500" />
              Target: {stat.target}
            </span>
            <span className="flex items-center gap-1">
              <Award size={12} className="text-amber-500" />
              {stat.progress >= 80 ? "Almost there!" : "Keep going!"}
            </span>
          </div>
        </div>

        {/* Click to expand indicator */}
        <div className="absolute bottom-3 right-3">
          <motion.div
            animate={{ rotate: selectedStat === index ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg
              className="h-4 w-4 text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Main Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} stat={stat} index={index} />
        ))}
      </div>

      {/* Expanded View */}
      <AnimatePresence>
        {selectedStat !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-lg">
              <h3 className="mb-4 text-lg font-bold text-gray-900">
                {stats[selectedStat].title} Details
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {detailedStats.map((detail, idx) => {
                  const Icon = detail.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3 rounded-xl bg-gray-50 p-4"
                    >
                      <div className={`rounded-xl ${detail.color}/10 p-2.5`}>
                        <Icon size={18} className={detail.color} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">{detail.label}</p>
                        <p className="font-semibold text-gray-900">{detail.value}</p>
                        <p className="text-xs text-emerald-600">{detail.change}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Quick Insights</h3>
            <p className="text-sm text-gray-500">Your performance at a glance</p>
          </div>
          <button className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50">
            View All →
          </button>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Revenue", value: "$4,820", change: "+18.4%", color: "text-emerald-600" },
            { label: "Orders Completed", value: "38", change: "+9%", color: "text-blue-600" },
            { label: "Conversion Rate", value: "3.2%", change: "+0.8%", color: "text-amber-600" },
            { label: "Avg. Order Value", value: "$127", change: "+5.2%", color: "text-purple-600" },
          ].map((insight, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="flex items-center justify-between rounded-xl bg-gray-50 p-4 transition hover:shadow-md"
            >
              <div>
                <p className="text-xs text-gray-500">{insight.label}</p>
                <p className="mt-1 text-lg font-bold text-gray-900">{insight.value}</p>
              </div>
              <span className={`text-sm font-semibold ${insight.color}`}>
                {insight.change}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}