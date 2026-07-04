"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";

import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaApple } from "react-icons/fa";

export default function SignInForm() {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);

    console.log(data);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
  };

  return (
  <>
    {/* ========================= */}
    {/* SOCIAL LOGIN */}
    {/* ========================= */}

    {!showEmailForm && (
      <div className="space-y-4">

        {/* Google */}

        <button
          type="button"
          className="w-full h-14 rounded-xl border border-gray-300 bg-white text-black hover:bg-gray-50 hover:border-green-500 transition flex items-center justify-center gap-3 font-semibold"
        >
          <FcGoogle size={24} />

          <span className="text-black font-semibold">
            Continue with Google
          </span>
        </button>

        {/* Continue with Email */}

        <button
          type="button"
          onClick={() => setShowEmailForm(true)}
          className="w-full h-14 rounded-xl border border-gray-300 bg-white text-black hover:bg-gray-50 hover:border-green-500 transition flex items-center justify-center gap-3 font-semibold"
        >
          <Mail
            size={20}
            className="text-gray-600"
          />

          <span className="text-black font-semibold">
            Continue with Email
          </span>
        </button>

        {/* Divider */}

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>

          <div className="relative flex justify-center">
            <span className="bg-white px-4 text-sm text-gray-500">
              OR
            </span>
          </div>
        </div>

        {/* Apple + GitHub */}

        <div className="grid grid-cols-2 gap-4">

          <button
            type="button"
            className="h-14 rounded-xl border border-gray-300 bg-white text-black hover:bg-gray-50 hover:border-black transition flex items-center justify-center gap-3 font-semibold"
          >
            <FaApple
              size={22}
              className="text-black"
            />

            <span className="text-black">
              Apple
            </span>
          </button>

          <button
            type="button"
            className="h-14 rounded-xl border border-gray-300 bg-white text-black hover:bg-gray-50 hover:border-black transition flex items-center justify-center gap-3 font-semibold"
          >
            <FaGithub
              size={22}
              className="text-black"
            />

            <span className="text-black">
              GitHub
            </span>
          </button>

        </div>

        {/* Register */}

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}

          <Link
            href="/register"
            className="font-semibold text-green-600 hover:underline"
          >
            Join here
          </Link>
        </p>

      </div>
    )}

      {/* ========================= */}
      {/* EMAIL LOGIN FORM */}
      {/* ========================= */}

      {showEmailForm && (

        <>

        <form
  onSubmit={handleSubmit(onSubmit)}
  className="space-y-5 animate-in fade-in duration-300"
>
  {/* Email */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Email Address
    </label>

    <div className="relative">
      <Mail
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="email"
        placeholder="Enter your email"
        {...register("email", {
          required: "Email is required",
        })}
        className="w-full h-14 rounded-xl border border-gray-300 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
      />
    </div>

    {errors.email && (
      <p className="text-red-500 text-sm mt-2">
        {errors.email.message}
      </p>
    )}
  </div>

  {/* Password */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Password
    </label>

    <div className="relative">
      <Lock
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        {...register("password", {
          required: "Password is required",
        })}
        className="w-full h-14 rounded-xl border border-gray-300 pl-12 pr-12 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
      />

      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-600"
      >
        {showPassword ? (
          <EyeOff size={20} />
        ) : (
          <Eye size={20} />
        )}
      </button>
    </div>

    {errors.password && (
      <p className="text-red-500 text-sm mt-2">
        {errors.password.message}
      </p>
    )}
  </div>

  {/* Remember */}
  <div className="flex items-center justify-between">

    <label className="flex items-center gap-2 text-sm text-gray-600">
      <input
        type="checkbox"
        className="accent-green-600"
      />
      Remember me
    </label>

    <Link
      href="/forgot-password"
      className="text-sm text-green-600 hover:underline"
    >
      Forgot password?
    </Link>

  </div>

  {/* Button */}

  <button
    type="submit"
    disabled={loading}
    className="w-full h-14 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60"
  >
    {loading && (
      <Loader2
        size={20}
        className="animate-spin"
      />
    )}

    {loading ? "Signing In..." : "Sign In"}
  </button>

  {/* Back */}

  <button
    type="button"
    onClick={() => setShowEmailForm(false)}
    className="w-full text-center text-green-600 font-medium hover:underline"
  >
    ← Back to Social Login
  </button>

  {/* Register */}

  <p className="text-center text-gray-600 pt-3">

    Don't have an account?{" "}

    <Link
      href="/register"
      className="font-semibold text-green-600 hover:underline"
    >
      Join here
    </Link>

  </p>

</form>

        </>
      )}

    </>
  );
}