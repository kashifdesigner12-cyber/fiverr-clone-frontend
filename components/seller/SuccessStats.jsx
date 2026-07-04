"use client";

import {
  DollarSign,
  Users,
  Globe,
  Star,
  TrendingUp,
  Briefcase,
} from "lucide-react";

const stats = [
  {
    icon: DollarSign,
    number: "$120M+",
    title: "Freelancer Earnings",
    desc: "Successfully paid to our freelancers.",
  },
  {
    icon: Users,
    number: "250K+",
    title: "Active Sellers",
    desc: "Professionals offering services worldwide.",
  },
  {
    icon: Globe,
    number: "160+",
    title: "Countries",
    desc: "Clients and freelancers across the globe.",
  },
  {
    icon: Star,
    number: "4.9/5",
    title: "Customer Rating",
    desc: "Average satisfaction from buyers.",
  },
  {
    icon: TrendingUp,
    number: "95%",
    title: "Success Rate",
    desc: "Projects completed successfully.",
  },
  {
    icon: Briefcase,
    number: "3M+",
    title: "Projects Completed",
    desc: "Delivered with quality and trust.",
  },
];

export default function SuccessStats() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold">

            OUR IMPACT

          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900">

            Trusted By Freelancers
            <span className="text-green-600"> Worldwide</span>

          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">

            Every day thousands of freelancers join DevMarket to grow
            their business, connect with global clients and earn online.

          </p>

        </div>

        {/* Stats Grid */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">

          {stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="group rounded-3xl border border-gray-200 bg-white p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
              >

                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition">

                  <Icon
                    size={32}
                    className="text-green-600 group-hover:text-white transition"
                  />

                </div>

                <h3 className="mt-8 text-5xl font-extrabold text-gray-900">

                  {item.number}

                </h3>

                <h4 className="mt-4 text-2xl font-bold">

                  {item.title}

                </h4>

                <p className="mt-4 text-gray-600 leading-8">

                  {item.desc}

                </p>

              </div>

            );

          })}

        </div>

        {/* Bottom Banner */}

        <div className="mt-24 rounded-[40px] bg-gradient-to-r from-[#013914] via-green-700 to-green-600 text-white overflow-hidden">

          <div className="grid lg:grid-cols-2 items-center">

            {/* Left */}

            <div className="p-14">

              <span className="uppercase tracking-[4px] text-green-200">

                Success Starts Here

              </span>

              <h2 className="mt-6 text-5xl font-bold leading-tight">

                Turn Your Skills
                <br />

                Into A Full-Time
                <br />

                Business

              </h2>

              <p className="mt-6 text-green-100 text-lg leading-8">

                Whether you're a web developer, designer, writer,
                marketer or video editor, DevMarket helps you connect
                with clients from around the world.

              </p>

              <button className="mt-10 bg-white text-green-700 px-8 py-4 rounded-xl font-bold hover:scale-105 transition">

                Become a Seller

              </button>

            </div>

            {/* Right */}

            <div className="grid grid-cols-2 gap-6 p-14">

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center">

                <h3 className="text-5xl font-bold">

                  24/7

                </h3>

                <p className="mt-3 text-green-100">

                  Support

                </p>

              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center">

                <h3 className="text-5xl font-bold">

                  99%

                </h3>

                <p className="mt-3 text-green-100">

                  Secure Payments

                </p>

              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center">

                <h3 className="text-5xl font-bold">

                  500K+

                </h3>

                <p className="mt-3 text-green-100">

                  Monthly Orders

                </p>

              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center">

                <h3 className="text-5xl font-bold">

                  4.9★

                </h3>

                <p className="mt-3 text-green-100">

                  Seller Rating

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}