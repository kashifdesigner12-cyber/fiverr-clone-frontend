"use client";

import { useState } from "react";

import ConversationSidebar from "./ConversationSidebar";
import ChatHeader from "./ChatHeader";
import ChatBody from "./ChatBody";
import ChatInput from "./ChatInput";
import ProfileSidebar from "./ProfileSidebar";

export default function ChatLayout() {
  const conversations = [
    {
      id: 1,
      name: "John Smith",
      username: "@johnsmith",
      online: true,
      avatar: "JS",
      lastMessage: "Can we start today?",
      unread: 2,
      time: "2m",
    },
    {
      id: 2,
      name: "Ali Hassan",
      username: "@alihassan",
      online: false,
      avatar: "AH",
      lastMessage: "Thank you.",
      unread: 0,
      time: "1h",
    },
    {
      id: 3,
      name: "Sara Khan",
      username: "@sarakhan",
      online: true,
      avatar: "SK",
      lastMessage: "I'll place the order.",
      unread: 1,
      time: "Yesterday",
    },
    {
      id: 4,
      name: "Ahmed Ali",
      username: "@ahmed",
      online: true,
      avatar: "AA",
      lastMessage: "Please send source code.",
      unread: 4,
      time: "Yesterday",
    },
    {
      id: 5,
      name: "Michael",
      username: "@michael",
      online: false,
      avatar: "M",
      lastMessage: "Looks great!",
      unread: 0,
      time: "Monday",
    },
  ];

  const [activeChat, setActiveChat] = useState(conversations[0]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "them",
      text: "Hello 👋",
      time: "09:30 AM",
    },
    {
      id: 2,
      sender: "me",
      text: "Hi, welcome to DevMarket.",
      time: "09:31 AM",
    },
    {
      id: 3,
      sender: "them",
      text: "I need a Fiverr style marketplace.",
      time: "09:32 AM",
    },
    {
      id: 4,
      sender: "me",
      text: "Sure, I can build it using Next.js.",
      time: "09:33 AM",
    },
    {
      id: 5,
      sender: "them",
      text: "Perfect 👍",
      time: "09:35 AM",
    },
  ]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "me",
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <section className="h-full w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="grid h-full w-full grid-cols-[320px_minmax(0,1fr)_300px] overflow-hidden">
        
        {/* Left Sidebar */}
        <ConversationSidebar
          conversations={conversations}
          activeChat={activeChat}
          setActiveChat={setActiveChat}
        />

        {/* Center - Chat Area */}
        <div className="flex h-full flex-col overflow-hidden bg-white">
          {/* Chat Header - Fixed at top */}
          <div className="flex-shrink-0">
            <ChatHeader activeChat={activeChat} />
          </div>

          {/* ChatBody - Takes remaining space and scrolls */}
          <div className="flex-1 overflow-y-auto">
            <ChatBody
              activeChat={activeChat}
              messages={messages}
            />
          </div>

          {/* ChatInput - Fixed at bottom */}
          <div className="flex-shrink-0 border-t border-gray-200 bg-white">
            <ChatInput sendMessage={sendMessage} />
          </div>
        </div>

        {/* Right Sidebar */}
        <ProfileSidebar activeChat={activeChat} />
      </div>
    </section>
  );
}