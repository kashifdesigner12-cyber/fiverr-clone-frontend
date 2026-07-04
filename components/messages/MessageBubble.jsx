"use client";

import { CheckCheck } from "lucide-react";

export default function MessageBubble({
  message,
  activeChat,
}) {
  const isMe = message.sender === "me";

  return (
    <div
      className={`flex ${
        isMe ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex items-end gap-3 ${
          isMe ? "flex-row-reverse" : ""
        }`}
      >
        {/* Avatar */}

        {!isMe && (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">

            {activeChat.avatar}

          </div>
        )}

        {/* Bubble */}

        <div
          className={`max-w-[520px] rounded-3xl px-5 py-4 shadow-sm transition-all ${
            isMe
              ? "rounded-br-md bg-green-600 text-white"
              : "rounded-bl-md border border-gray-200 bg-white text-gray-800"
          }`}
        >
          <p className="whitespace-pre-wrap break-words text-[15px] leading-7">

            {message.text}

          </p>

          <div
            className={`mt-3 flex items-center gap-1 text-xs ${
              isMe
                ? "justify-end text-green-100"
                : "text-gray-400"
            }`}
          >
                        <span>{message.time}</span>

            {isMe && (
              <>
                <CheckCheck
                  size={14}
                  className="ml-1"
                />

                <span className="ml-1">
                  Seen
                </span>
              </>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}