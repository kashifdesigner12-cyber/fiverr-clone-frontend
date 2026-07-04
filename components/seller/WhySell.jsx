"use client";

import {
  DollarSign,
  Globe,
  ShieldCheck,
  Briefcase,
  Clock3,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: DollarSign,
    title: "Earn More",
    desc: "Keep growing your income by selling your skills to clients worldwide with secure payments.",
  },
  {
    icon: Globe,
    title: "Global Clients",
    desc: "Reach millions of businesses and startups looking for talented freelancers every day.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "Every order is protected and payments are released safely after successful delivery.",
  },
  {
    icon: Briefcase,
    title: "Build Your Career",
    desc: "Create your professional profile, portfolio and become a trusted freelancer.",
  },
  {
    icon: Clock3,
    title: "Work Anytime",
    desc: "Choose your own working hours and accept projects whenever you're available.",
  },
  {
    icon: TrendingUp,
    title: "Grow Faster",
    desc: "Get repeat customers, improve your reputation and increase your monthly earnings.",
  },
];

export default function WhySell() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <span className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold">

            WHY CHOOSE DEVMARKET

          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900 leading-tight">

            Everything You Need
            <br />
            To Become A Successful Freelancer

          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">

            Join thousands of professionals building successful freelance
            careers. DevMarket provides all the tools you need to find
            clients, manage projects and grow your income.

          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="group bg-white border border-gray-200 rounded-3xl p-8 hover:border-green-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              >

                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition">

                  <Icon
                    size={30}
                    className="text-green-600 group-hover:text-white transition"
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-gray-900">

                  {item.title}

                </h3>

                <p className="mt-5 text-gray-600 leading-8">

                  {item.desc}

                </p>

                <button className="mt-8 text-green-600 font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">

                  Learn More

                  <span>→</span>

                </button>

              </div>

            );

          })}

        </div>

        {/* Bottom Banner */}

        <div className="mt-24 rounded-[40px] bg-gradient-to-r from-[#013914] to-green-700 text-white p-12 lg:p-16">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>

              <h2 className="text-5xl font-bold leading-tight">

                Start Selling
                <br />

                Today & Earn
                <br />

                From Anywhere

              </h2>

              <p className="mt-6 text-green-100 text-lg leading-8">

                Whether you're a developer, designer, writer, marketer,
                or video editor, DevMarket helps you connect with
                clients across the globe and build a successful
                freelance business.

              </p>

            </div>

            <div className="grid grid-cols-2 gap-6">

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center">

                <h3 className="text-5xl font-bold">

                  250K+

                </h3>

                <p className="mt-3 text-green-100">

                  Freelancers

                </p>

              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center">

                <h3 className="text-5xl font-bold">

                  5M+

                </h3>

                <p className="mt-3 text-green-100">

                  Active Buyers

                </p>

              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center">

                <h3 className="text-5xl font-bold">

                  160+

                </h3>

                <p className="mt-3 text-green-100">

                  Countries

                </p>

              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center">

                <h3 className="text-5xl font-bold">

                  24/7

                </h3>

                <p className="mt-3 text-green-100">

                  Support

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}