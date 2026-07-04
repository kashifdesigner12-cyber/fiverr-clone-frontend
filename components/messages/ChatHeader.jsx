"use client";

import {
  Phone,
  Video,
  MoreVertical,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

export default function ChatHeader({ activeChat }) {
  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white">

      <div className="flex h-20 items-center justify-between px-6">

        {/* Left */}

        <div className="flex items-center gap-4">

          <div className="relative">

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-lg font-bold text-white">

              {activeChat.avatar}

            </div>

            {activeChat.online && (

              <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-green-500"></span>

            )}

          </div>

          <div>

            <div className="flex items-center gap-2">

              <h2 className="text-lg font-bold text-gray-900">

                {activeChat.name}

              </h2>

              <ShieldCheck
                size={18}
                className="text-green-600"
              />

            </div>

            <div className="mt-1 flex items-center gap-2">

              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  activeChat.online
                    ? "bg-green-500"
                    : "bg-gray-400"
                }`}
              />

              <p className="text-sm text-gray-500">

                {activeChat.online
                  ? "Online"
                  : "Last seen recently"}

              </p>

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-3">
                    {/* View Order */}

          <button className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:border-green-600 hover:bg-green-50 hover:text-green-600 lg:flex">

            <ExternalLink size={16} />

            View Order

          </button>

          {/* Phone */}

          <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition-all hover:border-green-600 hover:bg-green-50 hover:text-green-600">

            <Phone size={18} />

          </button>

          {/* Video */}

          <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition-all hover:border-green-600 hover:bg-green-50 hover:text-green-600">

            <Video size={18} />

          </button>

          {/* More */}

          <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition-all hover:border-green-600 hover:bg-green-50 hover:text-green-600">

            <MoreVertical size={18} />

          </button>

        </div>

      </div>

    </header>

  );
}