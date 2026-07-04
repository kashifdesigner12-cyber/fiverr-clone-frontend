"use client";

import { Phone, Video, MoreVertical } from "lucide-react";
import ChatInput from "./ChatInput";

export default function ChatWindow({
  activeChat,
  messages,
  sendMessage,
}) {
  return (
    <div className="flex h-full flex-col">

      {/* ================= HEADER ================= */}

      <div className="flex items-center justify-between border-b bg-white px-6 py-4">

        <div className="flex items-center gap-4">

          <div className="relative">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-lg font-bold text-white">
              {activeChat.avatar}
            </div>

            {activeChat.online && (
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500"></span>
            )}

          </div>

          <div>

            <h2 className="text-lg font-semibold text-gray-900">
              {activeChat.name}
            </h2>

            <p className="text-sm text-green-600">
              {activeChat.online ? "Online" : "Last seen recently"}
            </p>

          </div>

        </div>

        {/* Right Icons */}

        <div className="flex items-center gap-2">

          <button className="rounded-xl border p-3 text-gray-600 transition hover:bg-green-50 hover:text-green-600">
            <Phone size={18} />
          </button>

          <button className="rounded-xl border p-3 text-gray-600 transition hover:bg-green-50 hover:text-green-600">
            <Video size={18} />
          </button>

          <button className="rounded-xl border p-3 text-gray-600 transition hover:bg-green-50 hover:text-green-600">
            <MoreVertical size={18} />
          </button>

        </div>

      </div>

      {/* ================= CHAT BODY ================= */}

      <div className="flex-1 overflow-y-auto bg-gray-50 px-6 py-6">

        <div className="space-y-5">

          {messages.map((msg) => (

            <div
              key={msg.id}
              className={`flex ${
                msg.sender === "me"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-md rounded-2xl px-5 py-3 shadow-sm ${
                  msg.sender === "me"
                    ? "bg-green-600 text-white"
                    : "border bg-white text-gray-800"
                }`}
              >

                <p className="text-sm leading-6">
                  {msg.text}
                </p>

                <p
                  className={`mt-2 text-[11px] ${
                    msg.sender === "me"
                      ? "text-green-100"
                      : "text-gray-400"
                  }`}
                >
                  {msg.time}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* ================= INPUT ================= */}

      <ChatInput sendMessage={sendMessage} />

    </div>
  );
}