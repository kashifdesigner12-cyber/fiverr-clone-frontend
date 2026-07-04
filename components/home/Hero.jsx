"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import Container from "../ui/Container";

const services = [
  "Website Development",
  "Logo Design",
  "WordPress Website",
  "SEO Expert",
  "Graphic Design",
  "Video Editing",
  "Mobile App Development",
  "UI UX Design",
  "Content Writing",
  "Social Media Marketing",
];

export default function Hero() {
  const [search, setSearch] = useState("");

  const filtered = services.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="bg-[#013914] text-white py-28">
      <Container>
        <div className="max-w-3xl">

          {/* <span className="bg-green-500/20 text-green-200 px-4 py-2 rounded-full text-sm">
            🚀 Hire Top Freelancers
          </span> */}

          <h1 className="mt-8 text-6xl font-bold leading-tight">
            Find the perfect freelance services for your business.
          </h1>

          <p className="mt-6 text-xl text-gray-300">
            Connect with talented freelancers from around the world.
          </p>

          {/* Search */}
          <div className="relative mt-10">

            <div className="flex bg-white rounded-xl overflow-hidden shadow-xl">

              <div className="flex items-center px-5">
                <Search className="text-gray-500" size={22} />
              </div>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for any service..."
                className="flex-1 py-5 px-2 text-gray-900 placeholder-gray-500 outline-none"
              />

              <button className="bg-green-500 hover:bg-green-600 px-8 font-semibold transition">
                Search
              </button>

            </div>

            {/* Suggestions */}

            {search && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl overflow-hidden z-50">

                {filtered.length ? (
                  filtered.map((item) => (
                    <div
                      key={item}
                      className="px-5 py-4 text-gray-800 hover:bg-gray-100 cursor-pointer border-b last:border-none"
                      onClick={() => setSearch(item)}
                    >
                      {item}
                    </div>
                  ))
                ) : (
                  <div className="px-5 py-4 text-gray-500">
                    No services found
                  </div>
                )}

              </div>
            )}

          </div>

          {/* Popular Searches */}

          <div className="mt-8 flex flex-wrap gap-3">

            <span className="text-gray-300">Popular:</span>

            {[
              "Website",
              "Logo",
              "WordPress",
              "SEO",
              "Video Editing",
            ].map((item) => (
              <button
                key={item}
                className="px-4 py-2 border border-white/30 rounded-full hover:bg-white hover:text-[#013914] transition"
              >
                {item}
              </button>
            ))}

          </div>

        </div>
      </Container>
    </section>
  );
}