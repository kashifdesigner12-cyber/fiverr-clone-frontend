import {
  Code2,
  Palette,
  Globe,
  Search,
  PenTool,
  Video,
  Smartphone,
  Database,
} from "lucide-react";

import Container from "../ui/Container";

const categories = [
  {
    title: "Web Development",
    jobs: "2,450+ Services",
    icon: Code2,
  },
  {
    title: "UI / UX Design",
    jobs: "1,120+ Services",
    icon: Palette,
  },
  {
    title: "WordPress",
    jobs: "980+ Services",
    icon: Globe,
  },
  {
    title: "SEO Marketing",
    jobs: "1,540+ Services",
    icon: Search,
  },
  {
    title: "Graphic Design",
    jobs: "3,200+ Services",
    icon: PenTool,
  },
  {
    title: "Video Editing",
    jobs: "1,670+ Services",
    icon: Video,
  },
  {
    title: "Mobile Apps",
    jobs: "890+ Services",
    icon: Smartphone,
  },
  {
    title: "Backend Development",
    jobs: "1,030+ Services",
    icon: Database,
  },
];

export default function Categories() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <Container>
        <div className="text-center mb-16">

          <span className="text-green-600 font-semibold uppercase tracking-widest">
            Explore
          </span>

          <h2 className="mt-3 text-5xl font-bold text-gray-900">
            Popular Categories
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Discover thousands of professional freelancers across the world's
            most popular service categories.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group bg-white rounded-2xl border border-gray-200 p-8 hover:border-green-500 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition">

                  <Icon
                    size={30}
                    className="text-green-600 group-hover:text-white transition"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-gray-500">
                  {item.jobs}
                </p>

                <button className="mt-6 text-green-600 font-semibold group-hover:translate-x-2 transition">
                  Explore →
                </button>

              </div>
            );
          })}

        </div>
      </Container>
    </section>
  );
}