"use client";

import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

export default function ChatBody({
  messages,
  activeChat,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <main className="h-full overflow-y-auto bg-[#f7f7f7]">

      {/* Date */}

      <div className="flex justify-center py-6">

        <span className="rounded-full border bg-white px-5 py-2 text-xs font-semibold text-gray-500 shadow-sm">

          Today

        </span>

      </div>

      {/* Messages */}

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-8 py-6">

        {messages.map((message) => (

          <MessageBubble
            key={message.id}
            message={message}
            activeChat={activeChat}
          />

        ))}

        {/* Auto Scroll */}

        <div ref={bottomRef} />

      </div>

    </main>
  );
}