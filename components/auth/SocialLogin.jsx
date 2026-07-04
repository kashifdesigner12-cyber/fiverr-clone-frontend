"use client";

import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { Mail } from "lucide-react";

export default function SocialLogin({ onEmail }) {
  return (
    <div className="space-y-4">

      {/* Google */}
      <button
        type="button"
        className="group w-full h-14 rounded-xl border border-gray-300 bg-white flex items-center justify-center gap-3 font-semibold text-gray-700 transition-all duration-300 hover:border-green-500 hover:shadow-md hover:-translate-y-0.5"
      >
        <FcGoogle size={24} />
        Continue with Google
      </button>

      {/* GitHub */}
      <button
        type="button"
        className="group w-full h-14 rounded-xl border border-gray-300 bg-white flex items-center justify-center gap-3 font-semibold text-gray-700 transition-all duration-300 hover:border-gray-900 hover:shadow-md hover:-translate-y-0.5"
      >
        <FaGithub size={22} />
        Continue with GitHub
      </button>

      {/* Email */}
      <button
        type="button"
        onClick={onEmail}
        className="group w-full h-14 rounded-xl border border-gray-300 bg-white flex items-center justify-center gap-3 font-semibold text-gray-700 transition-all duration-300 hover:border-green-500 hover:bg-green-50 hover:shadow-md hover:-translate-y-0.5"
      >
        <Mail size={20} />
        Continue with Email
      </button>

      {/* Divider */}
      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>

        <div className="relative flex justify-center">
          <span className="bg-white px-4 text-sm font-medium text-gray-400">
            OR
          </span>
        </div>
      </div>

    </div>
  );
}