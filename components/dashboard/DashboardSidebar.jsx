"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Briefcase,
  Wallet,
  Star,
  Settings,
  MessageCircle,
  Users,
  TrendingUp,
  BarChart,
  Calendar,
  FileText,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Award,
  Clock,
  ShoppingBag,
  Bell,
  Gift,
} from "lucide-react";

  const menuItems = [
  {
    section: "Main",
    items: [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        href: "/dashboard",
      },
      {
        icon: Briefcase,
        label: "My Gigs",
        href: "/dashboard/my-gigs",
      },
      {
        icon: ShoppingBag,
        label: "Orders",
        href: "/dashboard/orders",
      },
      {
        icon: MessageCircle,
        label: "Messages",
        href: "/dashboard/messages",
        badge: "2",
      },
    ],
  },

  {
    section: "Financial",
    items: [
      {
        icon: Wallet,
        label: "Earnings",
        href: "/dashboard/earnings",
      },
      {
        icon: BarChart,
        label: "Analytics",
        href: "/dashboard/analytics",
      },
    ],
  },

  {
    section: "Community",
    items: [
      {
        icon: Star,
        label: "Reviews",
        href: "/dashboard/reviews",
      },
    ],
  },

  {
    section: "Settings",
    items: [
      {
        icon: Settings,
        label: "Settings",
        href: "/dashboard/settings",
      },
    ],
  },
];

export default function DashboardSidebar({ isCollapsed = false, onToggle, isMobile = false, onClose }) {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState(null);

  const isActive = (href) => {
    if (href === "/dashboard") {
      return pathname === href;
    }
    return pathname?.startsWith(href);
  };

  return (
    <aside
      className={`relative flex h-full flex-col bg-white border-r border-gray-200 transition-all duration-300 ${
        isCollapsed ? "w-[72px]" : "w-[280px]"
      } ${isMobile ? "w-[280px]" : ""}`}
    >
      {/* Toggle Button (Desktop Only) */}
      {!isMobile && (
        <button
          onClick={onToggle}
          className="absolute -right-3 top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white shadow-md transition hover:bg-gray-50"
        >
          {isCollapsed ? (
            <ChevronRight size={14} className="text-gray-600" />
          ) : (
            <ChevronLeft size={14} className="text-gray-600" />
          )}
        </button>
      )}

      {/* Close Button (Mobile Only) */}
      {isMobile && (
        <div className="flex items-center justify-between border-b border-gray-100 p-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">DevMarket</span>
            <span className="text-xl text-emerald-600">.</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-gray-100"
          >
            <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* User Profile Summary */}
      {!isCollapsed && !isMobile && (
        <div className="border-b border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 p-[2px]">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
                <span className="text-lg font-bold text-gray-900">K</span>
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-900 truncate">Kashif</p>
              <div className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-emerald-500" />
                <p className="text-xs text-gray-500 truncate">Top Rated Seller</p>
              </div>
            </div>
            <div className="flex items-center gap-0.5">
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-gray-900">4.9</span>
            </div>
          </div>
        </div>
      )}

      {/* Collapsed User Avatar */}
      {isCollapsed && !isMobile && (
        <div className="flex justify-center border-b border-gray-100 py-4">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 p-[2px]">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
              <span className="text-sm font-bold text-gray-900">K</span>
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3">
        {menuItems.map((section, sectionIdx) => (
          <div key={sectionIdx} className="mb-4 last:mb-0">
            {!isCollapsed && !isMobile && (
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                {section.section}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                const isHovered = hoveredItem === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
                      active
                        ? "bg-emerald-50 text-emerald-600 shadow-sm"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    } ${isCollapsed && !isMobile ? "justify-center" : ""}`}
                    onMouseEnter={() => setHoveredItem(item.href)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <Icon
                      size={20}
                      className={`flex-shrink-0 transition-colors ${
                        active ? "text-emerald-500" : "text-gray-400 group-hover:text-gray-600"
                      }`}
                    />
                    
                    {(!isCollapsed || isMobile) && (
                      <span className="flex-1 truncate font-medium">{item.label}</span>
                    )}

                    {(!isCollapsed || isMobile) && item.badge && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}

                    {isCollapsed && !isMobile && (
                      <div className="absolute left-full ml-2 hidden rounded-lg bg-gray-900 px-2 py-1 text-xs text-white group-hover:block">
                        {item.label}
                        {item.badge && (
                          <span className="ml-1 rounded-full bg-red-500 px-1.5 py-0.5 text-[10px]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}

                    {active && !isCollapsed && !isMobile && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute right-0 h-8 w-1 rounded-l-full bg-emerald-500"
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-gray-100 p-3">
        {!isCollapsed && !isMobile && (
          <div className="rounded-xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 p-4">
            <div className="flex items-center gap-2">
              <Gift size={16} className="text-emerald-600" />
              <p className="text-sm font-medium text-gray-900">Earn More</p>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Complete your profile to get more orders
            </p>
            <button className="mt-3 w-full rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600">
              Upgrade to Pro
            </button>
          </div>
        )}

        {!isMobile && (
          <button
            className={`mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50 ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <LogOut size={20} />
            {!isCollapsed && <span>Logout</span>}
          </button>
        )}
      </div>
    </aside>
  );
}