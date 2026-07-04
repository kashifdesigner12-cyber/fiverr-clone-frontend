"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  Clock3,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Shield,
  Zap,
  Award,
  Info,
  Eye,
  Gift,
} from "lucide-react";

const cards = [
  {
    title: "Available Balance",
    value: "$4,820",
    change: "+12.5%",
    changeType: "up",
    subtitle: "Ready to withdraw",
    icon: Wallet,
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50",
    progress: 75,
    target: "$10,000",
    details: "Last withdrawal: 5 days ago",
  },
  {
    title: "Pending Clearance",
    value: "$1,120",
    change: "-3.2%",
    changeType: "down",
    subtitle: "Will be available in 2 days",
    icon: Clock3,
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    progress: 45,
    target: "$2,500",
    details: "2 orders pending clearance",
  },
  {
    title: "Withdrawn",
    value: "$15,480",
    change: "+8.7%",
    changeType: "up",
    subtitle: "Total withdrawn to date",
    icon: DollarSign,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    progress: 100,
    target: "$20,000",
    details: "12 successful withdrawals",
  },
  {
    title: "This Month",
    value: "$2,640",
    change: "+18.4%",
    changeType: "up",
    subtitle: "Earnings this month",
    icon: TrendingUp,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50",
    progress: 55,
    target: "$5,000",
    details: "15 orders this month",
  },
];

// Additional quick stats
const quickStats = [
  { label: "Avg. Daily Earnings", value: "$88.50", change: "+5.2%", icon: TrendingUp },
  { label: "This Week", value: "$620.00", change: "+2.8%", icon: Calendar },
  { label: "Last Month", value: "$2,180.00", change: "-1.2%", icon: Clock3 },
  { label: "Total Orders", value: "147", change: "+12.5%", icon: ShoppingBag },
];

// Import missing icons
function Calendar({ size, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  );
}

function ShoppingBag({ size, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
  );
}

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

export default function EarningsStats() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [progressValues, setProgressValues] = useState(cards.map(() => 0));

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgressValues(cards.map(c => c.progress));
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const StatCard = ({ card, index }) => {
    const Icon = card.icon;
    const isHovered = hoveredIndex === index;
    const isExpanded = selectedCard === index;
    const progressValue = progressValues[index] || 0;
    const { count, ref } = useCounter(
      parseInt(card.value.replace(/[^0-9]/g, '')),
      2000,
      card.value.startsWith('$') ? '$' : '',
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
        onClick={() => setSelectedCard(selectedCard === index ? null : index)}
        className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-500/5 cursor-pointer"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-white to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        {/* Decorative Elements */}
        <div className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${card.color} opacity-0 transition-all duration-500 group-hover:opacity-5 group-hover:scale-150`} />
        
        {/* Progress Ring */}
        <div className="absolute right-4 top-4">
          <div className="relative h-16 w-16">
            <svg className="h-16 w-16 -rotate-90 transform">
              <circle
                className="text-gray-100"
                strokeWidth="3"
                stroke="currentColor"
                fill="transparent"
                r="26"
                cx="32"
                cy="32"
              />
              <motion.circle
                initial={{ strokeDasharray: "0 163.36" }}
                animate={{ strokeDasharray: `${(progressValue / 100) * 163.36} 163.36` }}
                transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }}
                className="text-emerald-500"
                strokeWidth="3"
                stroke="currentColor"
                fill="transparent"
                r="26"
                cx="32"
                cy="32"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold text-gray-700">{progressValue}%</span>
            </div>
          </div>
        </div>

        {/* Top Section */}
        <div className="relative flex items-start justify-between pr-20">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-sm font-medium text-gray-500">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {card.title}
            </p>
            
            <motion.h2
              key={card.value}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              {card.value.startsWith('$') ? '$' : ''}
              {card.value.startsWith('$') ? count : card.value}
            </motion.h2>
          </div>

          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${card.color} text-white shadow-lg transition-all duration-300 group-hover:shadow-xl`}
          >
            <Icon size={24} className="relative z-10" />
            <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </motion.div>
        </div>

        {/* Change Indicator */}
        <div className="relative mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                card.changeType === "up"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {card.changeType === "up" ? (
                <ArrowUpRight size={12} />
              ) : (
                <ArrowDownRight size={12} />
              )}
              {card.change}
            </div>
            <span className="text-xs text-gray-400">vs last period</span>
          </div>

          <motion.div
            animate={{ x: isHovered ? 3 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowUpRight
              size={16}
              className={`text-gray-400 transition-all duration-300 ${
                isHovered ? "text-emerald-500" : ""
              }`}
            />
          </motion.div>
        </div>

        <p className="relative mt-1 text-xs text-gray-500">{card.subtitle}</p>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="relative mt-4 space-y-3 overflow-hidden"
            >
              <div className="rounded-xl bg-gray-50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Target</span>
                  <span className="font-semibold text-gray-900">{card.target}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-gray-500">Progress</span>
                  <span className="font-semibold text-emerald-600">{card.progress}%</span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                  <Info size={12} />
                  {card.details}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Click to expand indicator */}
        <div className="absolute bottom-3 right-3">
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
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
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <StatCard key={index} card={card} index={index} />
        ))}
      </div>

      {/* Quick Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {quickStats.map((stat, idx) => {
          const Icon = stat.icon;
          const isUp = stat.change.startsWith('+');
          return (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02, y: -2 }}
              className="group rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gray-100 p-2.5 text-gray-600 transition group-hover:bg-emerald-100 group-hover:text-emerald-600">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">{stat.label}</p>
                    <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold ${isUp ? 'text-emerald-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Withdrawal Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 p-3 text-white shadow-lg shadow-emerald-500/25">
              <Gift size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Ready to Withdraw?</h3>
              <p className="text-sm text-gray-500">You have $4,820 available for withdrawal</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="rounded-2xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50">
              View History
            </button>
            <button className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:shadow-emerald-500/40 hover:brightness-105">
              Withdraw Now
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}