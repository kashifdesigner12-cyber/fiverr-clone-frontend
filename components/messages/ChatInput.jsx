"use client";

import { useState } from "react";
import {
  Smile,
  Paperclip,
  Image,
  Mic,
  SendHorizontal,
} from "lucide-react";

export default function ChatInput({ sendMessage }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;

    sendMessage(text);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-5">

      <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 shadow-sm">

        {/* Emoji */}

        <button className="text-gray-500 transition hover:text-green-600">
          <Smile size={22} />
        </button>

        {/* Attachment */}

        <button className="text-gray-500 transition hover:text-green-600">
          <Paperclip size={22} />
        </button>

        {/* Image */}

        <button className="text-gray-500 transition hover:text-green-600">
          <Image size={22} />
        </button>

        {/* Voice */}

        <button className="text-gray-500 transition hover:text-green-600">
          <Mic size={22} />
        </button>

        {/* Input */}

        <input
          type="text"
          placeholder="Type your message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent px-2 text-[15px] text-black outline-none placeholder:text-gray-400"
        />
                {/* Send */}

        <button
          onClick={handleSend}
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600 text-white transition-all hover:bg-green-700 hover:scale-105"
        >
          <SendHorizontal size={20} />
        </button>

      </div>

    </div>
  );
}