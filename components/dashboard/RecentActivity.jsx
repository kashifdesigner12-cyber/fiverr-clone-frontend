"use client";

import {
  ShoppingBag,
  Star,
  DollarSign,
  MessageCircle,
} from "lucide-react";

const activity = [
  {
    icon: ShoppingBag,
    text: "New Order Received",
    time: "10 min ago",
  },
  {
    icon: Star,
    text: "New 5-Star Review",
    time: "30 min ago",
  },
  {
    icon: DollarSign,
    text: "Payment Cleared",
    time: "2 hours ago",
  },
  {
    icon: MessageCircle,
    text: "New Message",
    time: "4 hours ago",
  },
];

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-2xl border p-6 shadow-sm">

      <h2 className="text-xl font-bold mb-6">
        Recent Activity
      </h2>

      <div className="space-y-5">

        {activity.map((item, index) => {

          const Icon = item.icon;

          return (

            <div
              key={index}
              className="flex items-center gap-4"
            >

              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">

                <Icon
                  size={20}
                  className="text-green-600"
                />

              </div>

              <div>

                <h4 className="font-semibold">
                  {item.text}
                </h4>

                <p className="text-sm text-gray-500">
                  {item.time}
                </p>

              </div>

            </div>

          );

        })}

      </div>

    </div>
  );
}