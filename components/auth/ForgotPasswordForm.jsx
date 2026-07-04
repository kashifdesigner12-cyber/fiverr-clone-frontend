"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, Send } from "lucide-react";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend API yahan call hogi
    setSent(true);
  };

  if (sent) {
    return (
      <div className="text-center">

        <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
          <Mail className="text-green-600" size={30} />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Check Your Email
        </h2>

        <p className="mt-4 text-gray-600">
          We've sent a password reset link to
        </p>

        <p className="font-semibold text-gray-900 mt-1">
          {email}
        </p>

        <Link
          href="/signin"
          className="mt-8 inline-flex items-center gap-2 text-green-600 font-semibold hover:underline"
        >
          <ArrowLeft size={18} />
          Back to Sign In
        </Link>

      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      <div>

        <label className="block mb-2 font-medium text-gray-900">
          Email Address
        </label>

        <div className="relative">

          <Mail
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-4 text-gray-900 placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-200 outline-none"
          />

        </div>

      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-green-600 py-3 text-white font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
      >
        <Send size={18} />
        Send Reset Link
      </button>

      <div className="text-center">

        <Link
          href="/signin"
          className="inline-flex items-center gap-2 text-gray-700 hover:text-green-600 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Sign In
        </Link>

      </div>

    </form>
  );
}