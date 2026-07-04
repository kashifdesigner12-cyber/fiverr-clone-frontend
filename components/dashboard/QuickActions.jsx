"use client";

import Link from "next/link";
import {
  PlusCircle,
  Package,
  DollarSign,
  User,
} from "lucide-react";

const actions = [
  {
    title: "Create New Gig",
    href: "/seller/create-gig",
    icon: PlusCircle,
    color: "bg-green-600",
  },
  {
    title: "Manage Orders",
    href: "/dashboard/orders",
    icon: Package,
    color: "bg-blue-600",
  },
  {
    title: "View Earnings",
    href: "/dashboard/earnings",
    icon: DollarSign,
    color: "bg-yellow-500",
  },
  {
    title: "Edit Profile",
    href: "/dashboard/profile",
    icon: User,
    color: "bg-purple-600",
  },
];

export default function QuickActions() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border">

      <h2 className="text-xl font-bold mb-6">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

        {actions.map((item, index) => {

          const Icon = item.icon;

          return (
            <Link
              key={index}
              href={item.href}
              className="rounded-2xl border p-6 hover:shadow-md transition group"
            >
              <div
                className={`w-14 h-14 ${item.color} rounded-xl flex items-center justify-center mb-4`}
              >
                <Icon
                  className="text-white"
                  size={26}
                />
              </div>

              <h3 className="font-semibold group-hover:text-green-600 transition">
                {item.title}
              </h3>
            </Link>
          );

        })}

      </div>

    </div>
  );
}