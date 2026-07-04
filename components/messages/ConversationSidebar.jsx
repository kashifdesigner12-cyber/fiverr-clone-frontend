"use client";

import { useMemo, useState } from "react";
import { Search, Filter } from "lucide-react";

export default function ConversationSidebar({
  conversations,
  activeChat,
  setActiveChat,
}) {
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    return conversations.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, conversations]);

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden border-r border-gray-200 bg-white">

      {/* Header */}

      <div className="border-b border-gray-200 p-6">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold text-gray-900">
              Messages
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {conversations.length} Conversations
            </p>

          </div>

          <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 transition hover:border-green-500 hover:bg-green-50">

            <Filter
              size={18}
              className="text-gray-600"
            />

          </button>

        </div>

        {/* Search */}

        <div className="relative mt-6">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search conversations..."
            className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm text-black outline-none transition focus:border-green-600 focus:bg-white"
          />

        </div>

      </div>

      {/* Conversation List */}

      <div className="flex-1 overflow-y-auto py-2">

        {filteredUsers.map((user) => {

          const active =
            activeChat.id === user.id;

          return (

            <button
              key={user.id}
              onClick={() =>
                setActiveChat(user)
              }
              className={`group mx-3 mb-2 w-[calc(100%-24px)] rounded-2xl p-4 transition-all duration-200 ${
                active
                  ? "bg-green-50 shadow-sm ring-1 ring-green-200"
                  : "hover:bg-gray-50"
              }`}
            >

              <div className="flex items-start gap-4">
                                {/* Avatar */}

                <div className="relative flex-shrink-0">

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-base font-bold text-white">

                    {user.avatar}

                  </div>

                  {user.online && (
                    <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-green-500"></span>
                  )}

                </div>

                {/* User Info */}

                <div className="min-w-0 flex-1">

                  <div className="flex items-center justify-between">

                    <div className="min-w-0">

                      <h3 className="truncate text-[15px] font-semibold text-gray-900">
                        {user.name}
                      </h3>

                      <p className="truncate text-xs text-gray-500">
                        {user.username}
                      </p>

                    </div>

                    <span className="ml-3 whitespace-nowrap text-xs text-gray-400">
                      {user.time}
                    </span>

                  </div>

                  <div className="mt-2 flex items-center justify-between gap-3">

                    <p className="truncate text-sm text-gray-500">
                      {user.lastMessage}
                    </p>

                    {user.unread > 0 && (
                      <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-green-600 px-2 text-xs font-semibold text-white">
                        {user.unread}
                      </span>
                    )}

                  </div>

                </div>

              </div>

            </button>

          );

        })}

        {/* Empty State */}

        {filteredUsers.length === 0 && (

          <div className="flex h-60 items-center justify-center px-6">

            <div className="text-center">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">

                <Search
                  size={28}
                  className="text-gray-400"
                />

              </div>

              <h3 className="font-semibold text-gray-700">
                No Conversations
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Try searching with another name.
              </p>

            </div>

          </div>

        )}

      </div>

    </aside>

  );
}