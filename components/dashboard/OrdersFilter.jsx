"use client";

import { Search, Filter } from "lucide-react";

export default function OrdersFilter() {
  return (
    <div className="bg-white rounded-2xl border p-5">

      <div className="flex flex-col lg:flex-row gap-4">

        {/* Search */}

        <div className="relative flex-1">

          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search orders..."
            className="w-full h-12 border rounded-xl pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500"
          />

        </div>

        {/* Status */}

        <select className="h-12 rounded-xl border px-5 outline-none">

          <option>All Orders</option>

          <option>Pending</option>

          <option>In Progress</option>

          <option>Completed</option>

          <option>Cancelled</option>

        </select>

        {/* Filter */}

        <button className="h-12 px-6 rounded-xl border hover:border-green-500 flex items-center gap-2">

          <Filter size={18} />

          Filters

        </button>

      </div>

    </div>
  );
}