"use client";

import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Eye,
  Star,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Download,
  Filter,
  MoreVertical,
  Clock,
  Award,
  Zap,
  BarChart3,
  PieChart,
  MessageCircle,
  ThumbsUp,
  Share2,
  Settings,
  Search,
} from "lucide-react";
import { useState } from "react";

const stats = [
  {
    title: "Total Revenue",
    value: "$12,480",
    change: "+18.2%",
    positive: true,
    icon: DollarSign,
    subtitle: "Last 30 days",
  },
  {
    title: "Orders",
    value: "284",
    change: "+12.4%",
    positive: true,
    icon: ShoppingBag,
    subtitle: "12 pending",
  },
  {
    title: "Profile Views",
    value: "8,942",
    change: "+24.6%",
    positive: true,
    icon: Eye,
    subtitle: "2.4k unique",
  },
  {
    title: "Conversion Rate",
    value: "6.8%",
    change: "-1.2%",
    positive: false,
    icon: TrendingUp,
    subtitle: "Industry avg: 5.2%",
  },
];

const topGigs = [
  {
    title: "Build Professional Next.js Website",
    orders: 86,
    revenue: "$4,300",
    rating: 4.9,
    reviews: 72,
    level: "Top Rated",
    badge: "⭐",
  },
  {
    title: "Modern React Dashboard Design",
    orders: 64,
    revenue: "$3,120",
    rating: 4.8,
    reviews: 58,
    level: "Rising Talent",
    badge: "🚀",
  },
  {
    title: "Node.js REST API Development",
    orders: 41,
    revenue: "$2,050",
    rating: 5.0,
    reviews: 41,
    level: "Top Rated",
    badge: "⭐",
  },
];

const recentOrders = [
  {
    id: "#ORD-2451",
    client: "Sarah Johnson",
    gig: "Build Professional Next.js Website",
    amount: "$450",
    status: "Completed",
    date: "2 hours ago",
  },
  {
    id: "#ORD-2450",
    client: "Michael Chen",
    gig: "Modern React Dashboard Design",
    amount: "$320",
    status: "In Progress",
    date: "5 hours ago",
  },
  {
    id: "#ORD-2449",
    client: "Emily Rodriguez",
    gig: "Node.js REST API Development",
    amount: "$280",
    status: "Completed",
    date: "1 day ago",
  },
  {
    id: "#ORD-2448",
    client: "David Kim",
    gig: "Build Professional Next.js Website",
    amount: "$550",
    status: "Pending",
    date: "2 days ago",
  },
];

const performanceMetrics = [
  { label: "Response Rate", value: "98%", icon: MessageCircle },
  { label: "Avg. Response Time", value: "1.2 hrs", icon: Clock },
  { label: "Order Completion", value: "100%", icon: ThumbsUp },
  { label: "On-time Delivery", value: "99%", icon: Award },
];

const weeklyData = [
  { day: "Mon", revenue: 1200, orders: 12 },
  { day: "Tue", revenue: 1800, orders: 18 },
  { day: "Wed", revenue: 1400, orders: 14 },
  { day: "Thu", revenue: 2200, orders: 22 },
  { day: "Fri", revenue: 1900, orders: 19 },
  { day: "Sat", revenue: 800, orders: 8 },
  { day: "Sun", revenue: 600, orders: 6 },
];

const timeRanges = ["Last 7 Days", "Last 30 Days", "Last 90 Days", "This Year"];

export default function AnalyticsPage() {
  const [selectedRange, setSelectedRange] = useState("Last 30 Days");
  const maxRevenue = Math.max(...weeklyData.map(d => d.revenue));

  return (
    <div className="min-h-screen bg-[#f0fdf4] p-6 font-sans">
      {/* Modern Gradient Header - Green Theme */}
      <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-[#1DBF73] to-[#19A463] p-8 text-white shadow-xl">
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-green-500/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl"></div>
        
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/10 p-2.5 backdrop-blur-sm">
                <BarChart3 className="h-6 w-6 text-green-300" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
                <p className="mt-1 text-green-100">
                  Track your Fiverr performance and grow your freelance business
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Bar - Like Fiverr */}
            <div className="flex items-center rounded-xl bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <Search size={18} className="text-green-200" />
              <input
                type="text"
                placeholder="Search for any service..."
                className="ml-2 bg-transparent text-sm text-white placeholder-green-200 outline-none w-48"
              />
            </div>
            <button className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20">
              <Download size={18} />
              Export Report
            </button>
            <button className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20">
              <Settings size={18} />
              Settings
            </button>
          </div>
        </div>

        {/* Quick Stats in Header - Green Theme */}
        <div className="relative mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl bg-white/5 p-4 backdrop-blur-sm">
            <p className="text-sm text-green-200">Total Earnings</p>
            <p className="text-2xl font-bold">$12.5k</p>
            <span className="text-xs text-green-300">↑ 18.2%</span>
          </div>
          <div className="rounded-xl bg-white/5 p-4 backdrop-blur-sm">
            <p className="text-sm text-green-200">Active Gigs</p>
            <p className="text-2xl font-bold">12</p>
            <span className="text-xs text-green-300">+2 this month</span>
          </div>
          <div className="rounded-xl bg-white/5 p-4 backdrop-blur-sm">
            <p className="text-sm text-green-200">Total Clients</p>
            <p className="text-2xl font-bold">1.2k</p>
            <span className="text-xs text-green-300">↑ 24.6%</span>
          </div>
          <div className="rounded-xl bg-white/5 p-4 backdrop-blur-sm">
            <p className="text-sm text-green-200">Avg. Rating</p>
            <p className="text-2xl font-bold">4.9</p>
            <span className="text-xs text-yellow-300">★ Top Rated</span>
          </div>
        </div>
      </div>

      {/* Time Range Selector - Green Theme */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl bg-white p-1 shadow-sm">
          {timeRanges.map((range) => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                selectedRange === range
                  ? "bg-[#1DBF73] text-white shadow-lg"
                  : "text-gray-600 hover:bg-green-50"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
        <button className="ml-auto flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:shadow-md">
          <Filter size={18} />
          Filter
        </button>
      </div>

      {/* Stats Grid - Green Theme Cards */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-gradient-to-br from-green-500/5 to-emerald-500/5 blur-2xl"></div>
              
              <div className="relative flex items-start justify-between">
                <div className="rounded-xl bg-gradient-to-br from-[#1DBF73] to-[#19A463] p-3 text-white shadow-lg shadow-green-500/20">
                  <Icon size={24} />
                </div>

                <div
                  className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    item.positive
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {item.positive ? (
                    <ArrowUpRight size={14} />
                  ) : (
                    <ArrowDownRight size={14} />
                  )}
                  {item.change}
                </div>
              </div>

              <div className="relative mt-4">
                <h3 className="text-sm font-medium text-gray-500">{item.title}</h3>
                <p className="mt-1 text-2xl font-bold text-gray-900">{item.value}</p>
                <p className="mt-1 text-xs text-gray-400">{item.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Chart - Green Theme */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Revenue Overview</h2>
                <p className="text-sm text-gray-500">Weekly performance metrics</p>
              </div>
              <button className="rounded-lg p-2 hover:bg-gray-100">
                <MoreVertical size={20} className="text-gray-400" />
              </button>
            </div>

            {/* Custom Chart - Green Theme */}
            <div className="h-72">
              <div className="flex h-full items-end justify-between gap-4">
                {weeklyData.map((data, index) => (
                  <div key={data.day} className="flex flex-1 flex-col items-center">
                    <div className="relative w-full">
                      <div
                        className="rounded-lg bg-gradient-to-t from-[#1DBF73] to-[#3FD68A] transition-all hover:opacity-80"
                        style={{
                          height: `${(data.revenue / maxRevenue) * 200}px`,
                          maxHeight: "200px",
                        }}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#1DBF73] px-2 py-0.5 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                          ${data.revenue}
                        </div>
                      </div>
                    </div>
                    <span className="mt-2 text-xs font-medium text-gray-500">
                      {data.day}
                    </span>
                    <span className="text-xs text-gray-400">{data.orders} orders</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex justify-between border-t pt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-[#1DBF73]"></div>
                <span className="text-gray-600">Revenue</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-gray-600">Total: <strong className="text-gray-900">$9,900</strong></span>
                <span className="text-gray-600">Orders: <strong className="text-gray-900">99</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics - Green Theme */}
        <div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-lg font-semibold text-gray-900">Performance</h2>
            
            <div className="space-y-4">
              {performanceMetrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <div key={metric.label} className="flex items-center justify-between rounded-xl border p-4 transition hover:border-green-200 hover:bg-green-50/50">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-green-100 p-2 text-[#1DBF73]">
                        <Icon size={18} />
                      </div>
                      <span className="text-sm font-medium text-gray-600">
                        {metric.label}
                      </span>
                    </div>
                    <span className="text-lg font-bold text-gray-900">
                      {metric.value}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl bg-gradient-to-r from-[#1DBF73] to-[#19A463] p-4 text-white">
              <div className="flex items-center gap-3">
                <Zap className="h-5 w-5" />
                <div>
                  <p className="text-sm font-medium">Top Rated Seller</p>
                  <p className="text-xs text-green-100">You're in the top 10%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Two Columns */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Top Gigs - Green Theme */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Top Performing Gigs</h2>
              <p className="text-sm text-gray-500">Best selling services</p>
            </div>
            <button className="text-sm font-medium text-[#1DBF73] hover:text-[#19A463]">
              View All →
            </button>
          </div>

          <div className="space-y-4">
            {topGigs.map((gig, index) => (
              <div
                key={gig.title}
                className="group rounded-xl border p-4 transition hover:border-green-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-400">#{index + 1}</span>
                      <h3 className="font-semibold text-gray-900">{gig.title}</h3>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <ShoppingBag size={14} />
                        {gig.orders} orders
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign size={14} />
                        {gig.revenue}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="fill-yellow-400 text-yellow-400" size={14} />
                        {gig.rating} ({gig.reviews} reviews)
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-[#1DBF73]">
                      {gig.level}
                    </span>
                    <span className="mt-1 text-xl">{gig.badge}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders - Green Theme */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
              <p className="text-sm text-gray-500">Latest transactions</p>
            </div>
            <button className="text-sm font-medium text-[#1DBF73] hover:text-[#19A463]">
              View All →
            </button>
          </div>

          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="group rounded-xl border p-4 transition hover:border-green-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-gray-400">{order.id}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          order.status === "Completed"
                            ? "bg-green-100 text-green-600"
                            : order.status === "In Progress"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-yellow-100 text-yellow-600"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-gray-900">{order.client}</p>
                    <p className="text-xs text-gray-500">{order.gig}</p>
                    <div className="mt-2 flex items-center gap-4 text-xs text-gray-400">
                      <span>{order.amount}</span>
                      <span>•</span>
                      <span>{order.date}</span>
                    </div>
                  </div>
                  <button className="rounded-lg p-2 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-gray-100">
                    <MessageCircle size={16} className="text-gray-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-green-50 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-2 text-[#1DBF73]">
                <TrendingUp size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Earnings this week</p>
                <p className="text-xs text-gray-500">↑ 12% from last week</p>
              </div>
            </div>
            <span className="text-xl font-bold text-gray-900">$2,400</span>
          </div>
        </div>
      </div>

      {/* Footer Stats - Green Theme */}
      <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#1DBF73]">98%</p>
            <p className="text-xs text-gray-500">Response Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#1DBF73]">1.2hr</p>
            <p className="text-xs text-gray-500">Avg. Response</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#1DBF73]">100%</p>
            <p className="text-xs text-gray-500">Completion</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#1DBF73]">99%</p>
            <p className="text-xs text-gray-500">On-time Delivery</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#1DBF73]">4.9</p>
            <p className="text-xs text-gray-500">Avg. Rating</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#1DBF73]">12</p>
            <p className="text-xs text-gray-500">Active Gigs</p>
          </div>
        </div>
      </div>
    </div>
  );
}