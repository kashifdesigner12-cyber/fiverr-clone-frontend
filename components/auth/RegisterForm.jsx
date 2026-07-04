"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";

import {
  User,
  Mail,
  Eye,
  EyeOff,
  Lock,
  Loader2,
} from "lucide-react";

import { FcGoogle } from "react-icons/fc";
import { FaApple, FaGithub } from "react-icons/fa";

export default function RegisterForm() {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    setLoading(true);

    console.log(data);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
  };

  return (
  <>
    {!showEmailForm && (
      <div className="space-y-4">

        {/* Google */}

        <button
          type="button"
          className="w-full h-14 rounded-xl border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 hover:border-green-500 transition flex items-center justify-center gap-3 font-semibold"
        >
          <FcGoogle size={24} />

          <span className="text-gray-900 font-semibold">
            Continue with Google
          </span>
        </button>

        {/* Continue with Email */}

        <button
          type="button"
          onClick={() => setShowEmailForm(true)}
          className="w-full h-14 rounded-xl border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 hover:border-green-500 transition flex items-center justify-center gap-3 font-semibold"
        >
          <Mail
            size={20}
            className="text-gray-600"
          />

          <span className="text-gray-900 font-semibold">
            Continue with Email
          </span>
        </button>

        {/* Divider */}

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>

          <div className="relative flex justify-center">
            <span className="bg-white px-4 text-sm font-medium text-gray-500">
              OR
            </span>
          </div>
        </div>

        {/* Apple + GitHub */}

        <div className="grid grid-cols-2 gap-4">

          <button
            type="button"
            className="h-14 rounded-xl border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 hover:border-black transition flex items-center justify-center gap-3 font-semibold"
          >
            <FaApple
              size={22}
              className="text-black"
            />

            <span className="text-gray-900">
              Apple
            </span>
          </button>

          <button
            type="button"
            className="h-14 rounded-xl border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 hover:border-black transition flex items-center justify-center gap-3 font-semibold"
          >
            <FaGithub
              size={22}
              className="text-black"
            />

            <span className="text-gray-900">
              GitHub
            </span>
          </button>

        </div>

        {/* Login */}

        <p className="text-center text-gray-600 pt-4">
          Already have an account?{" "}

          <Link
            href="/signin"
            className="font-semibold text-green-600 hover:underline"
          >
            Sign In
          </Link>
        </p>

      </div>
    )}

      {showEmailForm && (
        <>
        <form
  onSubmit={handleSubmit(onSubmit)}
  className="space-y-5 animate-in fade-in duration-300"
>
  {/* First + Last Name */}
  <div className="grid grid-cols-2 gap-4">

    <div>
      <label className="block text-sm font-medium mb-2">
        First Name
      </label>

      <div className="relative">
        <User
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="John"
          {...register("firstName", {
            required: "First name is required",
          })}
          className="w-full h-14 rounded-xl border border-gray-300 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
        />
      </div>

      {errors.firstName && (
        <p className="mt-2 text-sm text-red-500">
          {errors.firstName.message}
        </p>
      )}
    </div>

    <div>
      <label className="block text-sm font-medium mb-2">
        Last Name
      </label>

      <div className="relative">
        <User
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Doe"
          {...register("lastName", {
            required: "Last name is required",
          })}
          className="w-full h-14 rounded-xl border border-gray-300 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
        />
      </div>

      {errors.lastName && (
        <p className="mt-2 text-sm text-red-500">
          {errors.lastName.message}
        </p>
      )}
    </div>

  </div>

  {/* Username */}

  <div>
    <label className="block text-sm font-medium mb-2">
      Username
    </label>

    <div className="relative">
      <User
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        placeholder="john_doe"
        {...register("username", {
          required: "Username is required",
        })}
        className="w-full h-14 rounded-xl border border-gray-300 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
      />
    </div>

    {errors.username && (
      <p className="mt-2 text-sm text-red-500">
        {errors.username.message}
      </p>
    )}
  </div>

  {/* Email */}

  <div>
    <label className="block text-sm font-medium mb-2">
      Email Address
    </label>

    <div className="relative">
      <Mail
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="email"
        placeholder="john@example.com"
        {...register("email", {
          required: "Email is required",
        })}
        className="w-full h-14 rounded-xl border border-gray-300 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
      />
    </div>

    {errors.email && (
      <p className="mt-2 text-sm text-red-500">
        {errors.email.message}
      </p>
    )}
  </div>
    {/* Password */}
  <div>
    <label className="block text-sm font-medium mb-2">
      Password
    </label>

    <div className="relative">
      <Lock
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Create a password"
        {...register("password", {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Minimum 6 characters",
          },
        })}
        className="w-full h-14 rounded-xl border border-gray-300 pl-12 pr-12 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
      />

      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-600"
      >
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>

    {errors.password && (
      <p className="mt-2 text-sm text-red-500">
        {errors.password.message}
      </p>
    )}
  </div>

  {/* Confirm Password */}
  <div>
    <label className="block text-sm font-medium mb-2">
      Confirm Password
    </label>

    <div className="relative">
      <Lock
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type={showConfirmPassword ? "text" : "password"}
        placeholder="Confirm password"
        {...register("confirmPassword", {
          required: "Confirm password is required",
          validate: (value) =>
            value === password || "Passwords do not match",
        })}
        className="w-full h-14 rounded-xl border border-gray-300 pl-12 pr-12 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
      />

      <button
        type="button"
        onClick={() =>
          setShowConfirmPassword(!showConfirmPassword)
        }
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-600"
      >
        {showConfirmPassword ? (
          <EyeOff size={20} />
        ) : (
          <Eye size={20} />
        )}
      </button>
    </div>

    {errors.confirmPassword && (
      <p className="mt-2 text-sm text-red-500">
        {errors.confirmPassword.message}
      </p>
    )}
  </div>

  {/* Account Type */}
  <div>
    <label className="block text-sm font-medium mb-3">
      I want to join as
    </label>

    <div className="grid grid-cols-2 gap-4">

      <label className="cursor-pointer rounded-xl border p-4 transition hover:border-green-600 has-[:checked]:border-green-600 has-[:checked]:bg-green-50">
        <input
          type="radio"
          value="buyer"
          {...register("role", {
            required: "Select account type",
          })}
          className="mr-2"
        />
        Buyer
      </label>

      <label className="cursor-pointer rounded-xl border p-4 transition hover:border-green-600 has-[:checked]:border-green-600 has-[:checked]:bg-green-50">
        <input
          type="radio"
          value="seller"
          {...register("role", {
            required: "Select account type",
          })}
          className="mr-2"
        />
        Seller
      </label>

    </div>

    {errors.role && (
      <p className="mt-2 text-sm text-red-500">
        {errors.role.message}
      </p>
    )}
  </div>

  {/* Terms */}
  <label className="flex items-start gap-3 text-sm text-gray-600">

    <input
      type="checkbox"
      {...register("terms", {
        required: "Accept Terms & Conditions",
      })}
      className="mt-1 accent-green-600"
    />

    <span>
      I agree to the{" "}
      <span className="text-green-600 font-medium">
        Terms & Conditions
      </span>{" "}
      and{" "}
      <span className="text-green-600 font-medium">
        Privacy Policy
      </span>.
    </span>

  </label>

  {errors.terms && (
    <p className="text-sm text-red-500">
      {errors.terms.message}
    </p>
  )}

  {/* Create Account */}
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

    {loading ? "Creating Account..." : "Create Account"}
  </button>

  {/* Back */}
  <button
    type="button"
    onClick={() => setShowEmailForm(false)}
    className="w-full text-center text-green-600 font-medium hover:underline"
  >
    ← Back to Social Login
  </button>

  <p className="text-center text-gray-600 pt-3">
    Already have an account?{" "}
    <Link
      href="/signin"
      className="font-semibold text-green-600 hover:underline"
    >
      Sign In
    </Link>
  </p>

</form>

        </>
      )}
    </>
  );
}