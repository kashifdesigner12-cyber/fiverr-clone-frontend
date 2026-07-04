"use client";

import Image from "next/image";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "UI/UX Designer",
    country: "United Kingdom",
    image: "/avatar.png",
    rating: 5,
    earning: "$8,500/month",
    review:
      "DevMarket completely changed my freelance career. Within a few weeks I started receiving clients from all over the world. The platform is easy to use and payments are always secure.",
  },
  {
    id: 2,
    name: "David Wilson",
    role: "Full Stack Developer",
    country: "Canada",
    image: "/avatar.png",
    rating: 5,
    earning: "$12,000/month",
    review:
      "The quality of buyers on DevMarket is amazing. I receive long-term projects and repeat clients every month. This has become my full-time income source.",
  },
  {
    id: 3,
    name: "Emily Brown",
    role: "Graphic Designer",
    country: "Australia",
    image: "/avatar.png",
    rating: 5,
    earning: "$6,300/month",
    review:
      "Creating my profile took only a few minutes. After publishing my gigs I started getting orders quickly. Highly recommended for every freelancer.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold">

            SUCCESS STORIES

          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900">

            Hear From Our
            <span className="text-green-600"> Top Freelancers</span>

          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">

            Thousands of professionals trust DevMarket to grow their
            freelance business and connect with clients worldwide.

          </p>

        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          {testimonials.map((item) => (

            <div
              key={item.id}
              className="group bg-white rounded-3xl border border-gray-200 p-8 hover:-translate-y-3 hover:border-green-500 hover:shadow-2xl transition-all duration-500"
            >

              {/* Quote */}

              <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition">

                <Quote
                  size={30}
                  className="text-green-600 group-hover:text-white"
                />

              </div>

              {/* Review */}

              <p className="mt-8 text-gray-600 leading-8 italic">

                "{item.review}"

              </p>

              {/* Rating */}

              <div className="flex gap-1 mt-8">

                {[1,2,3,4,5].map((star)=>(

                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />

                ))}

              </div>

              {/* User */}

              <div className="flex items-center gap-4 mt-8 pt-8 border-t">

                <Image
                  src={item.image}
                  alt={item.name}
                  width={70}
                  height={70}
                  className="rounded-full border-4 border-green-100"
                />

                <div>

                  <h3 className="font-bold text-xl">

                    {item.name}

                  </h3>

                  <p className="text-gray-500">

                    {item.role}

                  </p>

                  <p className="text-green-600 font-semibold">

                    {item.country}

                  </p>

                </div>

              </div>

              {/* Earnings */}

              <div className="mt-8 rounded-2xl bg-green-50 p-5">

                <p className="text-gray-500">

                  Average Monthly Earnings

                </p>

                <h3 className="text-4xl font-bold text-green-600 mt-2">

                  {item.earning}

                </h3>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom */}

        <div className="mt-20 flex justify-center gap-5">

          <button className="w-14 h-14 rounded-full border hover:bg-green-600 hover:text-white transition">

            <ChevronLeft className="mx-auto" />

          </button>

          <button className="w-14 h-14 rounded-full bg-green-600 text-white hover:bg-green-700 transition">

            <ChevronRight className="mx-auto" />

          </button>

        </div>

      </div>

    </section>
  );
}