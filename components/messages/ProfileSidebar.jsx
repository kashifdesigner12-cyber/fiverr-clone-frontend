"use client";

import {
  User,
  Star,
  Briefcase,
  DollarSign,
  Clock3,
  MapPin,
  Calendar,
  ShieldCheck,
} from "lucide-react";

export default function ProfileSidebar({ activeChat }) {
  return (
<aside className="hidden xl:flex h-full min-h-0 flex-col overflow-hidden border-l border-gray-200 bg-white">

      {/* Profile */}

      <div className="border-b border-gray-200 p-8">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-600 text-3xl font-bold text-white">

          {activeChat.avatar}

        </div>

        <h2 className="mt-5 text-center text-xl font-bold text-gray-900">
          {activeChat.name}
        </h2>

        <p className="mt-1 text-center text-sm text-green-600">
          {activeChat.online ? "● Online" : "Offline"}
        </p>

      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {/* Seller */}

        <div className="rounded-2xl border border-gray-200 p-5">

          <h3 className="mb-5 font-semibold text-gray-900">
            Seller Details
          </h3>

          <div className="space-y-5">

            <div className="flex items-center gap-3">

              <User className="text-green-600" size={18} />

              <div>

                <p className="text-xs text-gray-500">
                  Username
                </p>

                <p className="font-medium text-gray-900">
                  {activeChat.username}
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <Star
                className="text-yellow-500"
                size={18}
              />

              <div>

                <p className="text-xs text-gray-500">
                  Rating
                </p>

                <p className="font-medium text-gray-900">
                  4.9 (322 Reviews)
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
                  Seller Level
                </p>

                <p className="font-medium text-gray-900">
                  Top Rated Seller
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <MapPin
                className="text-green-600"
                size={18}
              />

              <div>

                <p className="text-xs text-gray-500">
                  Location
                </p>

                <p className="font-medium text-gray-900">
                  Pakistan
                </p>

              </div>

            </div>

          </div>

        </div>
                {/* Active Order */}

        <div className="rounded-2xl border border-gray-200 p-5">

          <h3 className="mb-5 font-semibold text-gray-900">
            Active Order
          </h3>

          <div className="space-y-5">

            <div className="flex items-center gap-3">

              <Briefcase
                size={18}
                className="text-green-600"
              />

              <div>

                <p className="text-xs text-gray-500">
                  Gig
                </p>

                <p className="font-medium text-gray-900">
                  Website Development
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <DollarSign
                size={18}
                className="text-green-600"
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

              <Calendar
                size={18}
                className="text-green-600"
              />

              <div>

                <p className="text-xs text-gray-500">
                  Started
                </p>

                <p className="font-medium text-gray-900">
                  01 Jul 2026
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <Clock3
                size={18}
                className="text-green-600"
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

        <button className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700">

          View Seller Profile

        </button>

      </div>

    </aside>
  );
}