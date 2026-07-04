"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  CodeXml,
  ArrowRight,
} from "lucide-react";

import Container from "../ui/Container";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const pathname = usePathname();

  const links = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Explore",
      href: "/explore",
    },
    {
      name: "Become Seller",
      href: "/seller",
    },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">

      <Container>

        <div className="flex items-center justify-between h-20">

          {/* Logo */}

          <Link
            href="/"
            className="flex items-center gap-3 group"
          >

            <div className="w-11 h-11 rounded-xl bg-green-600 flex items-center justify-center shadow-lg transition duration-300 group-hover:scale-110 group-hover:rotate-6">

              <CodeXml
                size={22}
                className="text-white"
              />

            </div>

            <div>

              <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
                Dev<span className="text-green-600">Market</span>
              </h1>

              <p className="text-xs text-gray-500 -mt-1">
                Freelance Marketplace
              </p>

            </div>

          </Link>

          {/* Desktop Menu */}

          <div className="hidden md:flex items-center gap-8">

            {links.map((item) => {

              const active = pathname === item.href;

              return (

                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative font-medium transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-green-600 after:transition-all after:duration-300 ${
                    active
                      ? "text-green-600 after:w-full"
                      : "text-gray-700 hover:text-green-600 after:w-0 hover:after:w-full"
                  }`}
                >

                  {item.name}

                </Link>

              );

            })}

            <Link
              href="/signin"
              className={`px-5 py-2 rounded-lg border transition-all duration-300 ${
                pathname === "/signin"
                  ? "border-green-600 bg-green-50 text-green-600"
                  : "border-gray-300 text-gray-700 hover:border-green-600 hover:text-green-600 hover:shadow-md"
              }`}
            >

              Sign In

            </Link>

            <Link
              href="/register"
              className={`group flex items-center gap-2 px-6 py-3 rounded-xl shadow-lg transition-all duration-300 ${
                pathname === "/register"
                  ? "bg-green-700 text-white"
                  : "bg-green-600 text-white hover:bg-green-700 hover:shadow-green-300 hover:scale-105"
              }`}
            >

              Join

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />

            </Link>

          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700"
          >

            {open ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}

          </button>

        </div>
        {/* Mobile Menu */}

        {open && (
          <div className="md:hidden border-t bg-white py-6">

            <div className="flex flex-col gap-5">

              {links.map((item) => {

                const active = pathname === item.href;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`font-medium transition px-2 ${
                      active
                        ? "text-green-600"
                        : "text-gray-700 hover:text-green-600"
                    }`}
                  >
                    {item.name}
                  </Link>
                );

              })}

              <Link
                href="/signin"
                onClick={() => setOpen(false)}
                className={`rounded-lg border py-3 text-center font-medium transition ${
                  pathname === "/signin"
                    ? "border-green-600 bg-green-50 text-green-600"
                    : "border-gray-300 text-gray-700 hover:border-green-600 hover:text-green-600"
                }`}
              >
                Sign In
              </Link>

              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className={`rounded-xl py-3 text-center font-semibold transition ${
                  pathname === "/register"
                    ? "bg-green-700 text-white"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                Join DevMarket
              </Link>

            </div>

          </div>
        )}

      </Container>

    </nav>
  );
}