"use client";

import { TrendingUp, ChevronDown, Download, Calendar, ArrowUp, ArrowDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RevenueChart() {
  const [selectedPeriod, setSelectedPeriod] = useState("12M");
  const [hoveredMonth, setHoveredMonth] = useState(null);
  const [animatedValues, setAnimatedValues] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const chartRef = useRef(null);

  const periods = [
    { label: "Last 7 Days", value: "7D" },
    { label: "Last 30 Days", value: "30D" },
    { label: "Last 12 Months", value: "12M" },
    { label: "All Time", value: "ALL" },
  ];

  const months = [
    { name: "Jan", value: 42, revenue: 840 },
    { name: "Feb", value: 58, revenue: 1160 },
    { name: "Mar", value: 46, revenue: 920 },
    { name: "Apr", value: 73, revenue: 1460 },
    { name: "May", value: 60, revenue: 1200 },
    { name: "Jun", value: 88, revenue: 1760 },
    { name: "Jul", value: 72, revenue: 1440 },
    { name: "Aug", value: 95, revenue: 1900 },
    { name: "Sep", value: 82, revenue: 1640 },
    { name: "Oct", value: 115, revenue: 2300 },
    { name: "Nov", value: 96, revenue: 1920 },
    { name: "Dec", value: 135, revenue: 2700 },
  ];

  const maxValue = Math.max(...months.map(m => m.value));
  const totalRevenue = months.reduce((sum, m) => sum + m.revenue, 0);
  const prevPeriodRevenue = 11200; // Mock previous period
  const growth = ((totalRevenue - prevPeriodRevenue) / prevPeriodRevenue * 100).toFixed(1);

  // Animate bars on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValues(months.map(m => m.value));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Re-animate on period change
  useEffect(() => {
    setAnimatedValues([]);
    const timer = setTimeout(() => {
      setAnimatedValues(months.map(m => m.value));
    }, 200);
    return () => clearTimeout(timer);
  }, [selectedPeriod]);

  const getGradientColor = (value) => {
    const percentage = (value / maxValue) * 100;
    if (percentage > 80) return "from-emerald-500 to-emerald-600";
    if (percentage > 60) return "from-emerald-400 to-emerald-500";
    if (percentage > 40) return "from-emerald-300 to-emerald-400";
    return "from-emerald-200 to-emerald-300";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative rounded-3xl border border-gray-200 bg-white p-7 shadow-lg shadow-gray-100/50 transition-all hover:shadow-xl"
    >
      {/* Header */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Revenue Overview
          </p>

          <motion.h2
            key={totalRevenue}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-2 text-4xl font-bold text-gray-900"
          >
            ${totalRevenue.toLocaleString()}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-3 flex items-center gap-3"
          >
            <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-600">
              <TrendingUp size={16} className="stroke-[2.5]" />
              <span className="font-semibold">+{growth}%</span>
            </div>
            <span className="text-sm text-gray-500">vs previous period</span>
          </motion.div>
        </div>

        <div className="flex items-center gap-3">
          {/* Period Selector */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium transition-all hover:border-gray-300 hover:shadow-sm"
            >
              <Calendar size={16} className="text-gray-500" />
              {periods.find(p => p.value === selectedPeriod)?.label || "Select Period"}
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${showDropdown ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-xl z-50"
                >
                  {periods.map((period) => (
                    <button
                      key={period.value}
                      onClick={() => {
                        setSelectedPeriod(period.value);
                        setShowDropdown(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-gray-50 ${
                        selectedPeriod === period.value ? "bg-emerald-50 text-emerald-600 font-medium" : "text-gray-700"
                      }`}
                    >
                      {period.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Export Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-xl border border-gray-200 bg-white p-2.5 text-gray-500 transition-all hover:border-gray-300 hover:text-gray-700"
          >
            <Download size={18} />
          </motion.button>
        </div>
      </div>

      {/* Chart */}
      <div className="relative mt-10">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 flex h-[230px] flex-col justify-between text-xs text-gray-400">
          <span>${(maxValue * 20).toLocaleString()}</span>
          <span>${(maxValue * 15).toLocaleString()}</span>
          <span>${(maxValue * 10).toLocaleString()}</span>
          <span>${(maxValue * 5).toLocaleString()}</span>
          <span>$0</span>
        </div>

        <div className="ml-12 flex h-72 items-end justify-between gap-3">
          {months.map((month, index) => {
            const percentage = (month.value / maxValue) * 100;
            const isHovered = hoveredMonth === index;
            const currentValue = animatedValues[index] || 0;
            const currentPercentage = (currentValue / maxValue) * 100;

            return (
              <motion.div
                key={month.name}
                className="group relative flex flex-1 flex-col items-center"
                onMouseEnter={() => setHoveredMonth(index)}
                onMouseLeave={() => setHoveredMonth(null)}
              >
                <div className="relative flex w-full items-end justify-center" style={{ height: "230px" }}>
                  {/* Tooltip */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="absolute -top-16 z-10 rounded-lg bg-gray-900 px-3 py-2 text-center text-white shadow-xl"
                      >
                        <p className="text-sm font-semibold">${month.revenue}</p>
                        <p className="text-xs text-gray-300">{month.name}</p>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Bar */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${currentPercentage}%` }}
                    transition={{ duration: 0.8, delay: index * 0.05, ease: "easeOut" }}
                    className={`relative w-full rounded-t-2xl bg-gradient-to-t ${getGradientColor(month.value)} transition-all duration-300 group-hover:scale-y-105 group-hover:shadow-lg group-hover:shadow-emerald-500/20`}
                  >
                    {/* Glow effect on hover */}
                    {isHovered && (
                      <div className="absolute -inset-1 rounded-t-2xl bg-emerald-400 opacity-20 blur-xl" />
                    )}
                  </motion.div>
                </div>

                <span className={`mt-3 text-xs font-medium transition-colors ${
                  isHovered ? "text-gray-900" : "text-gray-400"
                }`}>
                  {month.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-10 grid gap-4 md:grid-cols-4"
      >
        {[
          {
            label: "This Month",
            value: "$3,240",
            change: "+12.3%",
            up: true,
            color: "bg-gray-50",
          },
          {
            label: "Last Month",
            value: "$2,760",
            change: "-5.2%",
            up: false,
            color: "bg-gray-50",
          },
          {
            label: "Growth",
            value: "+18.4%",
            change: "+2.1%",
            up: true,
            color: "bg-emerald-50",
          },
          {
            label: "Avg. Order",
            value: "$145",
            change: "+8.7%",
            up: true,
            color: "bg-blue-50",
          },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.02, y: -2 }}
            className={`rounded-2xl ${stat.color} p-5 transition-all`}
          >
            <p className="text-sm text-gray-500">{stat.label}</p>
            <div className="mt-2 flex items-end justify-between">
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              <div className={`flex items-center gap-1 text-xs font-medium ${
                stat.up ? "text-emerald-600" : "text-red-500"
              }`}>
                {stat.up ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                {stat.change}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Progress bar */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-6 h-0.5 bg-gradient-to-r from-emerald-200 via-emerald-400 to-emerald-200 rounded-full"
      />
    </motion.div>
  );
}