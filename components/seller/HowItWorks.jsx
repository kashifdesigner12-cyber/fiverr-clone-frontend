"use client";

import {
  UserPlus,
  FileText,
  ShoppingBag,
  Wallet,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    id: "01",
    icon: UserPlus,
    title: "Create Your Profile",
    description:
      "Build a professional freelancer profile with your skills, experience, portfolio and personal information.",
  },
  {
    id: "02",
    icon: FileText,
    title: "Publish Your Gig",
    description:
      "Create attractive service listings, set your pricing, delivery time and showcase your expertise.",
  },
  {
    id: "03",
    icon: ShoppingBag,
    title: "Receive Orders",
    description:
      "Clients discover your services, place orders and communicate directly through the platform.",
  },
  {
    id: "04",
    icon: Wallet,
    title: "Get Paid Securely",
    description:
      "Complete the project successfully and receive secure payments directly into your account.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-28 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <span className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold">

            HOW IT WORKS

          </span>

          <h2 className="mt-6 text-5xl font-bold text-gray-900">

            Start Selling In
            <span className="text-green-600"> 4 Easy Steps</span>

          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">

            Getting started on DevMarket is simple. Create your profile,
            publish your services and begin earning from clients around
            the world.

          </p>

        </div>

        {/* Timeline */}

        <div className="relative mt-24">

          {/* Line */}

          <div className="hidden lg:block absolute top-14 left-0 right-0 h-1 bg-green-100">

            <div className="w-full h-full bg-gradient-to-r from-green-500 to-green-700 rounded-full"></div>

          </div>

          {/* Cards */}

          <div className="grid lg:grid-cols-4 gap-10 relative">

            {steps.map((step) => {

              const Icon = step.icon;

              return (

                <div
                  key={step.id}
                  className="group relative bg-white rounded-3xl border border-gray-200 p-8 hover:border-green-500 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
                >

                  {/* Step Number */}

                  <div className="absolute -top-5 left-8 bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg">

                    {step.id}

                  </div>

                  {/* Icon */}

                  <div className="mt-8 w-20 h-20 rounded-2xl bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition duration-300">

                    <Icon
                      size={36}
                      className="text-green-600 group-hover:text-white transition"
                    />

                  </div>

                  {/* Title */}

                  <h3 className="mt-8 text-2xl font-bold text-gray-900">

                    {step.title}

                  </h3>

                  {/* Description */}

                  <p className="mt-5 text-gray-600 leading-8">

                    {step.description}

                  </p>

                  {/* Button */}

                  <button className="mt-8 text-green-600 font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">

                    Learn More

                    <ArrowRight size={18} />

                  </button>

                </div>

              );

            })}

          </div>

        </div>

        {/* Bottom CTA */}

        <div className="mt-24 bg-gradient-to-r from-[#013914] to-green-700 rounded-[40px] p-14 text-white">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>

              <h2 className="text-5xl font-bold leading-tight">

                Ready To Start
                <br />

                Your Freelancing
                <br />

                Journey?

              </h2>

              <p className="mt-6 text-green-100 text-lg leading-8">

                Join thousands of freelancers already earning on
                DevMarket. It only takes a few minutes to create your
                profile and publish your first gig.

              </p>

            </div>

            <div className="flex justify-center lg:justify-end">

              <a
                href="/seller/create-gig"
                className="bg-white text-green-700 px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 hover:shadow-2xl transition duration-300"
              >

                Create Your First Gig →

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}