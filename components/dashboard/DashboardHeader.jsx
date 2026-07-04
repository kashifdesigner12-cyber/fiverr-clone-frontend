"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bell,
  MessageCircle,
  Menu,
  ChevronDown,
  Plus,
  Settings,
  HelpCircle,
  LogOut,
  User,
  LayoutDashboard,
  Briefcase,
  Star,
  Wallet,
  Sparkles,
  X,
  TrendingUp,
  Gift,
  Award,
  Clock,
} from "lucide-react";

// Mock user data
const userData = {
  name: "Kashif",
  email: "kashif@devmarket.com",
  avatar: "/images/avatar.jpg",
  role: "Top Rated Seller",
  level: "Level Two Seller",
  balance: 950000,
  notifications: 3,
  messages: 2,
  joinedDate: "August 2024",
  totalEarnings: 1250000,
  completedOrders: 147,
  rating: 4.9,
};

// Notification data
const notifications = [
  {
    id: 1,
    type: "order",
    title: "New Order Received",
    description: "John placed an order for React Website",
    time: "5 min ago",
    read: false,
    icon: Briefcase,
    color: "bg-emerald-500",
  },
  {
    id: 2,
    type: "message",
    title: "New Message",
    description: "Sarah replied to your message",
    time: "1 hour ago",
    read: false,
    icon: MessageCircle,
    color: "bg-blue-500",
  },
  {
    id: 3,
    type: "payment",
    title: "Payment Received",
    description: "$320 has been credited to your account",
    time: "3 hours ago",
    read: true,
    icon: Wallet,
    color: "bg-amber-500",
  },
  {
    id: 4,
    type: "review",
    title: "New Review",
    description: "David left a 5-star review",
    time: "1 day ago",
    read: true,
    icon: Star,
    color: "bg-purple-500",
  },
];

const quickActions = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Briefcase, label: "My Gigs", href: "/seller/gigs" },
  { icon: Wallet, label: "Earnings", href: "/seller/earnings" },
  { icon: Star, label: "Reviews", href: "/seller/reviews" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export default function DashboardHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [unreadNotifications, setUnreadNotifications] = useState(
    notifications.filter(n => !n.read).length
  );

  const pathname = usePathname();
  const profileRef = useRef(null);
  const notificationRef = useRef(null);
  const searchRef = useRef(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
        document.querySelector('input[type="search"]')?.focus();
      }
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsProfileOpen(false);
        setIsNotificationsOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search logic
    console.log("Searching for:", searchQuery);
  };

  const markAllAsRead = () => {
    setUnreadNotifications(0);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-20 transition-all duration-300 ${
          isScrolled
            ? "border-b border-gray-200 bg-white shadow-lg"
            : "border-b border-transparent bg-white/95 backdrop-blur"
        }`}
      >
        <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left Section */}
          <div className="flex items-center gap-4 lg:gap-8">
            {/* Mobile Menu Button */}
            <button
              className="rounded-xl p-2 transition hover:bg-gray-100 lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <Menu size={22} className="text-gray-700" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <span className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                DevMarket
              </span>
              <span className="ml-0.5 text-3xl leading-none text-emerald-600 sm:text-4xl">
                .
              </span>
              <div className="ml-2 hidden rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 lg:block">
                PRO
              </div>
            </Link>

            {/* Desktop Search */}
            <div ref={searchRef} className="relative hidden lg:block">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="search"
                    placeholder="Search gigs, orders, buyers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchOpen(true)}
                    className="h-11 w-[350px] rounded-2xl border border-gray-200 bg-gray-50 pl-11 pr-20 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-emerald-500 focus:bg-white focus:shadow-lg focus:shadow-emerald-500/10 xl:w-[430px]"
                  />
                  <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg border border-gray-200 bg-white px-2 py-1 text-[10px] font-medium text-gray-500">
                    ⌘K
                  </kbd>
                </div>
              </form>

              {/* Search Dropdown */}
              <AnimatePresence>
                {isSearchOpen && searchQuery.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
                  >
                    <div className="p-2">
                      {["React Development", "UI/UX Design", "Next.js Project", "Node.js API"].map((item) => (
                        <button
                          key={item}
                          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition hover:bg-gray-50"
                          onClick={() => {
                            setSearchQuery(item);
                            setIsSearchOpen(false);
                          }}
                        >
                          <Search size={16} className="text-gray-400" />
                          <span className="text-sm text-gray-700">{item}</span>
                          <span className="ml-auto text-xs text-gray-400">Popular</span>
                        </button>
                      ))}
                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-emerald-600 transition hover:bg-emerald-50">
                          View all results →
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Create Gig Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden lg:block"
            >
              <Link
                href="/seller/create-gig"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40 hover:brightness-105"
              >
                <Plus size={18} className="stroke-[2.5]" />
                Create Gig
              </Link>
            </motion.div>

            {/* Messages */}
            <button
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:bg-gray-50 lg:h-11 lg:w-11"
              aria-label="Messages"
            >
              <MessageCircle size={20} className="text-gray-600" />
              {userData.messages > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                  {userData.messages}
                </span>
              )}
            </button>

            {/* Notifications */}
            <div ref={notificationRef} className="relative">
              <button
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:bg-gray-50 lg:h-11 lg:w-11"
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                aria-label="Notifications"
              >
                <Bell size={20} className="text-gray-600" />
                {unreadNotifications > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white ring-2 ring-white">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-[380px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
                  >
                    <div className="flex items-center justify-between border-b border-gray-100 p-4">
                      <div>
                        <h3 className="font-bold text-gray-900">Notifications</h3>
                        <p className="text-xs text-gray-500">
                          {unreadNotifications} unread
                        </p>
                      </div>
                      <button
                        onClick={markAllAsRead}
                        className="rounded-xl px-3 py-1.5 text-xs font-medium text-emerald-600 transition hover:bg-emerald-50"
                      >
                        Mark all read
                      </button>
                    </div>

                    <div className="max-h-[400px] overflow-y-auto p-2">
                      {notifications.map((notification) => {
                        const Icon = notification.icon;
                        return (
                          <motion.div
                            key={notification.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`group flex cursor-pointer items-start gap-3 rounded-xl p-3 transition ${
                              !notification.read
                                ? "bg-emerald-50/50"
                                : "hover:bg-gray-50"
                            }`}
                          >
                            <div className={`rounded-xl ${notification.color} p-2.5 text-white shadow-lg`}>
                              <Icon size={16} />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900">
                                {notification.title}
                              </p>
                              <p className="text-xs text-gray-500">
                                {notification.description}
                              </p>
                              <p className="mt-1 text-xs text-gray-400">{notification.time}</p>
                            </div>
                            {!notification.read && (
                              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
                            )}
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="border-t border-gray-100 p-4 text-center">
                      <Link
                        href="/notifications"
                        className="text-sm font-medium text-emerald-600 transition hover:text-emerald-700"
                      >
                        View all notifications →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Help - Desktop only */}
            <button
              className="hidden h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:bg-gray-50 lg:flex"
              aria-label="Help"
            >
              <HelpCircle size={20} className="text-gray-600" />
            </button>

            {/* Settings - Desktop only */}
            <button
              className="hidden h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:bg-gray-50 lg:flex"
              aria-label="Settings"
              onClick={() => window.location.href = "/settings"}
            >
              <Settings size={20} className="text-gray-600" />
            </button>

            {/* Balance - Desktop only */}
            <div className="hidden items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/50 px-4 py-2.5 lg:flex">
              <Wallet size={16} className="text-emerald-600" />
              <span className="text-sm font-bold text-emerald-700">
                ${userData.balance.toLocaleString()}
              </span>
              <span className="text-xs text-emerald-500">USD</span>
            </div>

            {/* Profile Dropdown */}
            <div ref={profileRef} className="relative">
              <button
                className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-3 py-2 transition hover:border-gray-300 hover:shadow-md"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                aria-label="Profile menu"
              >
                <div className="relative">
                  <div className="h-9 w-9 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 p-[2px]">
                    <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
                      {userData.avatar ? (
                        <Image
                          src={userData.avatar}
                          alt={userData.name}
                          width={36}
                          height={36}
                          className="rounded-[10px] object-cover"
                        />
                      ) : (
                        <span className="text-sm font-bold text-gray-900">
                          {userData.name[0]}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
                </div>

                <div className="hidden text-left xl:block">
                  <p className="text-sm font-bold text-gray-900">
                    {userData.name}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={12} className="text-emerald-500" />
                    <p className="text-xs text-gray-500">
                      {userData.role}
                    </p>
                  </div>
                </div>

                <ChevronDown 
                  size={18} 
                  className={`text-gray-400 transition-transform duration-200 ${
                    isProfileOpen ? "rotate-180" : ""
                  }`} 
                />
              </button>

              {/* Profile Dropdown Menu */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-[280px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
                  >
                    {/* Profile Header */}
                    <div className="border-b border-gray-100 p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 p-[2px]">
                          <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
                            <span className="text-lg font-bold text-gray-900">
                              {userData.name[0]}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-gray-900">
                            {userData.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {userData.email}
                          </p>
                          <div className="mt-1 flex items-center gap-2">
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                              {userData.level}
                            </span>
                            <span className="flex items-center gap-0.5 text-xs text-gray-500">
                              <Star size={12} className="fill-amber-400 text-amber-400" />
                              {userData.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="p-2">
                      {quickActions.map((action) => {
                        const Icon = action.icon;
                        const isActive = pathname === action.href;
                        return (
                          <Link
                            key={action.label}
                            href={action.href}
                            className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition ${
                              isActive
                                ? "bg-emerald-50 text-emerald-600"
                                : "text-gray-700 hover:bg-gray-50"
                            }`}
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <Icon size={18} className={isActive ? "text-emerald-500" : "text-gray-400"} />
                            {action.label}
                            {isActive && (
                              <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            )}
                          </Link>
                        );
                      })}
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-100" />

                    {/* Bottom Actions */}
                    <div className="p-2">
                      <button
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
                        onClick={() => {
                          // Handle logout
                          setIsProfileOpen(false);
                        }}
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-gray-100 bg-gray-50/50 p-3 text-center">
                      <p className="text-[10px] text-gray-400">
                        DevMarket v2.0 • {userData.joinedDate}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="border-t border-gray-200 bg-white px-4 pb-3 pt-2 lg:hidden">
          <form onSubmit={handleSearch} className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 pl-9 pr-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-emerald-500 focus:bg-white"
            />
          </form>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed left-0 top-0 z-50 h-full w-80 bg-white shadow-2xl lg:hidden"
            >
              <div className="flex h-full flex-col">
                {/* Menu Header */}
                <div className="flex items-center justify-between border-b border-gray-100 p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-gray-900">DevMarket</span>
                    <span className="text-xl text-emerald-600">.</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded-xl p-2 transition hover:bg-gray-100"
                  >
                    <X size={22} className="text-gray-600" />
                  </button>
                </div>

                {/* User Info */}
                <div className="border-b border-gray-100 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 p-[2px]">
                      <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
                        <span className="text-lg font-bold text-gray-900">
                          {userData.name[0]}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{userData.name}</p>
                      <p className="text-xs text-gray-500">{userData.role}</p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-1">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-700 transition hover:bg-gray-50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <LayoutDashboard size={20} className="text-gray-400" />
                    Dashboard
                  </Link>
                  <Link
                    href="/seller/gigs"
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-700 transition hover:bg-gray-50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Briefcase size={20} className="text-gray-400" />
                    My Gigs
                  </Link>
                  <Link
                    href="/seller/earnings"
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-700 transition hover:bg-gray-50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Wallet size={20} className="text-gray-400" />
                    Earnings
                  </Link>
                  <Link
                    href="/seller/reviews"
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-700 transition hover:bg-gray-50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Star size={20} className="text-gray-400" />
                    Reviews
                  </Link>
                  <div className="border-t border-gray-100 my-2" />
                  <Link
                    href="/seller/create-gig"
                    className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3 text-emerald-600 transition hover:bg-emerald-100"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Plus size={20} />
                    Create Gig
                  </Link>
                  <button
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-600 transition hover:bg-red-50"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      // Handle logout
                    }}
                  >
                    <LogOut size={20} />
                    Logout
                  </button>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 p-4">
                  <p className="text-center text-xs text-gray-400">
                    DevMarket v2.0
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}