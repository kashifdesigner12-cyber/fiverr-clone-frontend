"use client";

import { Search } from "lucide-react";

export default function ConversationList({
  conversations,
  activeChat,
  setActiveChat,
}) {
  return (
    <div className="flex flex-col h-full">

      {/* Header */}
      <div className="p-5 border-b bg-white">

        <h2 className="text-2xl font-bold text-gray-900">
          Messages
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Keep in touch with your buyers & sellers
        </p>

        {/* Search */}

        <div className="relative mt-5">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-black outline-none transition focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100"
          />

        </div>

      </div>

      {/* Conversation List */}

      <div className="flex-1 overflow-y-auto">

        {conversations.map((user) => (

          <button
            key={user.id}
            onClick={() => setActiveChat(user)}
            className={`w-full border-b border-gray-100 px-5 py-4 transition-all duration-200 hover:bg-green-50 ${
              activeChat.id === user.id
                ? "bg-green-50 border-l-4 border-l-green-600"
                : ""
            }`}
          >

            <div className="flex items-start gap-3">

              {/* Avatar */}

              <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-green-600 font-semibold text-white">

                {user.avatar}

                {user.online && (
                  <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500"></span>
                )}

              </div>

              {/* User Info */}

              <div className="flex-1 text-left">

                <div className="flex items-center justify-between">

                  <h3 className="font-semibold text-gray-900">
                    {user.name}
                  </h3>

                  <span className="text-xs text-gray-500">
                    {user.time}
                  </span>

                </div>

                <div className="mt-1 flex items-center justify-between">

                  <p className="truncate text-sm text-gray-500 max-w-[170px]">
                    {user.lastMessage}
                  </p>

                  {user.unread > 0 && (

                    <span className="ml-3 flex h-6 min-w-[24px] items-center justify-center rounded-full bg-green-600 px-2 text-xs font-semibold text-white">

                      {user.unread}

                    </span>

                  )}

                </div>

              </div>

            </div>

          </button>

        ))}

      </div>

    </div>
  );
}