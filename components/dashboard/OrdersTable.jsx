"use client";

import Image from "next/image";
import {
  MessageCircle,
  Eye,
  CheckCircle,
} from "lucide-react";

const orders = [
  {
    id: "#DM1024",
    buyer: "John Smith",
    avatar: "/images/avatar.jpg",
    gig: "Next.js Website Development",
    amount: "$180",
    delivery: "2 Days",
    status: "In Progress",
  },
  {
    id: "#DM1025",
    buyer: "Sarah",
    avatar: "/images/avatar2.jpg",
    gig: "React Dashboard UI",
    amount: "$95",
    delivery: "Tomorrow",
    status: "Pending",
  },
  {
    id: "#DM1026",
    buyer: "David",
    avatar: "/images/avatar3.jpg",
    gig: "Node.js REST API",
    amount: "$240",
    delivery: "Delivered",
    status: "Completed",
  },
];

export default function OrdersTable() {
  return (
    <div className="bg-white rounded-2xl border overflow-hidden shadow-sm">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr>

              <th className="text-left p-5">Order</th>

              <th className="text-left p-5">Buyer</th>

              <th className="text-left p-5">Gig</th>

              <th className="text-left p-5">Price</th>

              <th className="text-left p-5">Delivery</th>

              <th className="text-left p-5">Status</th>

              <th className="text-center p-5">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {orders.map((order) => (

              <tr
                key={order.id}
                className="border-t hover:bg-gray-50"
              >
                                <td className="p-5 font-semibold">
                  {order.id}
                </td>

                {/* Buyer */}

                <td className="p-5">
                  <div className="flex items-center gap-3">

                    <Image
                      src={order.avatar}
                      alt={order.buyer}
                      width={45}
                      height={45}
                      className="rounded-full object-cover"
                    />

                    <div>

                      <h4 className="font-semibold text-gray-900">
                        {order.buyer}
                      </h4>

                      <p className="text-sm text-gray-500">
                        Buyer
                      </p>

                    </div>

                  </div>
                </td>

                {/* Gig */}

                <td className="p-5">

                  <p className="font-medium max-w-[230px]">
                    {order.gig}
                  </p>

                </td>

                {/* Price */}

                <td className="p-5">

                  <span className="font-bold text-green-600 text-lg">
                    {order.amount}
                  </span>

                </td>

                {/* Delivery */}

                <td className="p-5">

                  <span className="text-gray-600">
                    {order.delivery}
                  </span>

                </td>

                {/* Status */}

                <td className="p-5">

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold
                    ${
                      order.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {order.status}
                  </span>

                </td>

                {/* Actions */}

                <td className="p-5">

                  <div className="flex items-center justify-center gap-3">

                    {/* Chat */}

                    <button
                      className="w-10 h-10 rounded-lg border hover:bg-green-50 hover:border-green-500 transition flex items-center justify-center"
                    >
                      <MessageCircle
                        size={18}
                        className="text-green-600"
                      />
                    </button>

                    {/* View */}

                    <button
                      className="w-10 h-10 rounded-lg border hover:bg-blue-50 hover:border-blue-500 transition flex items-center justify-center"
                    >
                      <Eye
                        size={18}
                        className="text-blue-600"
                      />
                    </button>

                    {/* Deliver */}

                    <button
                      className="w-10 h-10 rounded-lg border hover:bg-green-50 hover:border-green-500 transition flex items-center justify-center"
                    >
                      <CheckCircle
                        size={18}
                        className="text-green-600"
                      />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}