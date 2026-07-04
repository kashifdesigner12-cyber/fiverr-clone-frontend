"use client";

import { useState } from "react";
import { FileText, FolderOpen, Tag, AlignLeft } from "lucide-react";

export default function GigBasicInfo({ nextStep }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const categories = [
    "Web Development",
    "UI/UX Design",
    "WordPress",
    "Graphic Design",
    "Video Editing",
    "Digital Marketing",
    "SEO",
    "Content Writing",
    "Mobile App",
  ];

  const subCategories = [
    "Landing Page",
    "Business Website",
    "Ecommerce",
    "Portfolio",
    "Dashboard",
    "Blog",
  ];

  return (
    <section id="basic-info" className="scroll-mt-40 bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Header */}

          <div className="bg-[#013914] px-8 py-6">
            <h2 className="text-3xl font-bold text-white">Basic Information</h2>

            <p className="text-green-100 mt-2">
              Tell buyers what you're offering.
            </p>
          </div>

          <div className="p-8 space-y-8">
            {/* Gig Title */}

            <div>
              <label className="font-semibold text-black flex items-center gap-2 mb-3">
                <FileText size={18} className="text-black" />
                Gig Title
              </label>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                maxLength={80}
                placeholder="I will build a modern responsive website..."
                className="w-full rounded-xl border border-gray-300 bg-white text-black placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-200 p-4 outline-none transition"
              />

              <div className="mt-2 text-right text-sm text-black">
                {title.length}/80
              </div>
            </div>

            {/* Category */}

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="font-semibold text-black flex items-center gap-2 mb-3">
                  <FolderOpen size={18} className="text-black" />
                  Category
                </label>

                <select className="w-full rounded-xl border border-gray-300 bg-white text-black p-4 focus:border-green-600 outline-none">
                  <option className="text-black">Select Category</option>

                  {categories.map((cat) => (
                    <option key={cat} className="text-black">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-black flex items-center gap-2 mb-3">
                  <FolderOpen size={18} className="text-black" />
                  Sub Category
                </label>

                <select className="w-full rounded-xl border border-gray-300 bg-white text-black p-4 focus:border-green-600 outline-none">
                  <option className="text-black">Select Sub Category</option>

                  {subCategories.map((cat) => (
                    <option key={cat} className="text-black">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tags */}

            <div>
              <label className="font-semibold text-black flex items-center gap-2 mb-3">
                <Tag size={18} className="text-black" />
                Search Tags
              </label>

              <input
                placeholder="React, Next.js, Tailwind, Website..."
                className="w-full rounded-xl border border-gray-300 bg-white text-black placeholder:text-gray-400 p-4 focus:border-green-600 outline-none"
              />

              <p className="mt-2 text-black text-sm">
                Separate tags with commas.
              </p>
            </div>

            {/* Description */}

            <div>
              <label className="font-semibold text-black flex items-center gap-2 mb-3">
                <AlignLeft size={18} className="text-black" />
                Description
              </label>

              <textarea
                rows={8}
                maxLength={1200}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your service in detail..."
                className="w-full rounded-xl border border-gray-300 bg-white text-black placeholder:text-gray-400 p-4 resize-none focus:border-green-600 outline-none"
              />

              <div className="flex justify-between mt-2">
                <p className="text-black text-sm">
                  Explain your service clearly.
                </p>

                <span className="text-sm text-black">
                  {description.length}/1200
                </span>
              </div>
            </div>

            {/* Tips */}

            <div className="rounded-2xl bg-green-50 border border-green-200 p-6">
              <h3 className="font-bold text-green-700 text-lg">
                💡 Tips for Better Sales
              </h3>

              <ul className="mt-4 space-y-3 text-black">
                <li>• Use a clear and attractive title.</li>

                <li>• Choose the correct category.</li>

                <li>• Add relevant search tags.</li>

                <li>• Write a detailed description.</li>

                <li>• Mention your experience and benefits.</li>
              </ul>
            </div>

            {/* Buttons */}

            <div className="flex justify-between pt-6 border-t">
              <button className="px-8 py-4 rounded-xl border border-gray-300 hover:bg-gray-100 text-black font-semibold transition">
                Save Draft
              </button>

              <button
                onClick={() => {
                  if (title.trim() === "") {
                    alert("Please enter Gig Title");
                    return;
                  }

                  if (description.trim() === "") {
                    alert("Please enter Description");
                    return;
                  }

                  nextStep();
                }}
                className="rounded-xl bg-green-600 px-10 py-4 font-semibold text-white transition hover:bg-green-700"
              >
                Continue →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
