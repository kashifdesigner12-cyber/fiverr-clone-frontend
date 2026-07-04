"use client";

import {
  User,
  Briefcase,
  DollarSign,
  Clock3,
  ExternalLink,
  ShieldCheck,
  Circle,
} from "lucide-react";

export default function ChatSidebar({ activeChat }) {
  return (
    <div className="h-full overflow-y-auto bg-white">

      {/* Profile */}

      <div className="border-b p-8">

        <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-600 text-3xl font-bold text-white">

          {activeChat.avatar}

          {activeChat.online && (
            <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-4 border-white bg-green-500"></span>
          )}

        </div>

        <h2 className="mt-5 text-center text-xl font-bold text-gray-900">
          {activeChat.name}
        </h2>

        <div className="mt-2 flex items-center justify-center gap-2 text-sm text-green-600">
          <Circle className="h-3 w-3 fill-current" />
          {activeChat.online ? "Online" : "Offline"}
        </div>

      </div>

      {/* Info */}

      <div className="space-y-5 p-6">

        <div className="rounded-2xl border bg-gray-50 p-5">

          <h3 className="mb-4 font-semibold text-gray-900">
            Seller Information
          </h3>

          <div className="space-y-4">

            <div className="flex items-center gap-3">

              <User className="text-green-600" size={18} />

              <div>
                <p className="text-xs text-gray-500">Seller Level</p>
                <p className="font-medium text-gray-900">
                  Level 2 Seller
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <ShieldCheck
                className="text-green-600"
                size={18}
              />

              <div>
                <p className="text-xs text-gray-500">
                  Response Rate
                </p>
                <p className="font-medium text-gray-900">
                  100%
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Order */}

        <div className="rounded-2xl border bg-gray-50 p-5">

          <h3 className="mb-4 font-semibold text-gray-900">
            Active Order
          </h3>

          <div className="space-y-4">

            <div className="flex items-center gap-3">

              <Briefcase
                className="text-green-600"
                size={18}
              />

              <div>
                <p className="text-xs text-gray-500">
                  Gig
                </p>
                <p className="font-medium text-gray-900">
                  Modern Website Development
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <DollarSign
                className="text-green-600"
                size={18}
              />

              <div>
                <p className="text-xs text-gray-500">
                  Budget
                </p>
                <p className="font-medium text-gray-900">
                  $250
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <Clock3
                className="text-green-600"
                size={18}
              />

              <div>
                <p className="text-xs text-gray-500">
                  Delivery
                </p>
                <p className="font-medium text-gray-900">
                  3 Days Left
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Buttons */}

        <div className="space-y-3">

          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-medium text-white transition hover:bg-green-700">

            <ExternalLink size={18} />

            View Gig

          </button>

          <button className="w-full rounded-xl border px-4 py-3 font-medium text-gray-700 transition hover:bg-gray-100">

            View Profile

          </button>

        </div>

      </div>

    </div>
  );
}