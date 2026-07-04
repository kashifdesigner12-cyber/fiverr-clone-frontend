"use client";

import Image from "next/image";
import { ExternalLink, Heart, Eye, Plus } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const portfolio = [
  {
    id: 1,
    title: "DevMarket Marketplace",
    category: "Marketplace",
    image: "/images/portfolio/project1.jpg",
    likes: 245,
    views: 3240,
    live: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Restaurant Website",
    category: "Business",
    image: "/images/portfolio/project2.jpg",
    likes: 186,
    views: 2510,
    live: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Admin Dashboard",
    category: "Dashboard",
    image: "/images/portfolio/project3.jpg",
    likes: 321,
    views: 4650,
    live: "#",
    github: "#",
  },
];

export default function PortfolioCard() {
  return (
    <div className="bg-white rounded-3xl border shadow-sm p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold">Portfolio</h2>

          <p className="text-gray-500 mt-1">
            Showcase your best work.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl transition">
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {/* Portfolio Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {portfolio.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl border overflow-hidden group hover:shadow-xl transition-all duration-300"
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                <a
                  href={project.live}
                  className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition"
                >
                  <ExternalLink size={20} className="text-black" />
                </a>

                <a
                  href={project.github}
                  className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition"
                >
                  <FaGithub size={20} className="text-black" />
                </a>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <span className="inline-block text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
                {project.category}
              </span>

              <h3 className="font-bold text-lg mt-4">
                {project.title}
              </h3>

              <div className="flex justify-between mt-5 text-gray-500">
                <div className="flex items-center gap-2">
                  <Heart size={18} />
                  <span>{project.likes}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Eye size={18} />
                  <span>{project.views}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}