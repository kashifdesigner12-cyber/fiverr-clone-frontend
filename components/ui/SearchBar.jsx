"use client";

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";

const categories = [
  "All Categories",
  "Web Development",
  "UI/UX Design",
  "Graphic Design",
  "Logo Design",
  "WordPress",
  "SEO",
  "Digital Marketing",
  "Video Editing",
  "Content Writing",
  "Mobile App Development",
  "AI Services",
];

export default function SearchBar({
  placeholder = "Search for any service...",
  onSearch,
  className = "",
}) {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [open, setOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSearch) {
      onSearch({
        keyword,
        category,
      });
    } else {
      console.log({
        keyword,
        category,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col lg:flex-row overflow-hidden ${className}`}
    >
      {/* Category */}

      <div className="relative border-b lg:border-b-0 lg:border-r border-gray-200">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="h-full px-5 py-4 flex items-center justify-between gap-2 min-w-[220px] bg-gray-50 hover:bg-gray-100 transition"
        >
          <span className="text-sm font-medium truncate">
            {category}
          </span>

          <ChevronDown
            size={18}
            className={`transition ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open && (
          <div className="absolute left-0 top-full mt-2 w-full bg-white rounded-xl shadow-2xl border z-50 max-h-72 overflow-y-auto">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setOpen(false);
                }}
                className="w-full text-left px-5 py-3 hover:bg-emerald-50 transition"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Search */}

      <div className="flex-1 flex items-center">
        <Search
          className="ml-5 text-gray-400"
          size={20}
        />

        <input
          value={keyword}
          onChange={(e) =>
            setKeyword(e.target.value)
          }
          placeholder={placeholder}
          className="w-full px-4 py-5 outline-none text-gray-900 placeholder:text-gray-400"
        />
      </div>

      {/* Button */}

      <button
        type="submit"
        className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-10 py-5 transition"
      >
        Search
      </button>
    </form>
  );
}