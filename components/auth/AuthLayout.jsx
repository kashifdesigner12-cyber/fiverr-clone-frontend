"use client";

import AuthBanner from "./AuthBanner";

export default function AuthLayout({
  title,
  subtitle,
  children,
}) {
  return (
    <div className="min-h-screen bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 lg:p-8">

      {/* Main Auth Card */}
      <div className="w-full max-w-[1120px] h-auto lg:h-[720px] bg-white rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.25)]">

        <div className="grid h-full lg:grid-cols-[48%_52%]">

          {/* Left Banner */}
          <AuthBanner />

          {/* Right Side */}
          <div className="flex items-center justify-center bg-white">

            <div className="w-full max-w-[470px] px-8 py-10 lg:px-12">

              <h1 className="text-[42px] font-bold text-gray-900 leading-tight">
                {title}
              </h1>

              <div className="mt-3 text-[18px] text-gray-600">
                {subtitle}
              </div>

              <div className="mt-10">
                {children}
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}