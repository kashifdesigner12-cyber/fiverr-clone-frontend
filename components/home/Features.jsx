import {
  ShieldCheck,
  BadgeCheck,
  Headphones,
  Clock,
} from "lucide-react";
import Container from "../ui/Container";

const features = [
  {
    title: "Verified Freelancers",
    description:
      "Hire trusted professionals with verified profiles, ratings, and real client reviews.",
    icon: BadgeCheck,
  },
  {
    title: "Secure Payments",
    description:
      "Your payment stays protected and is released only after you approve the completed work.",
    icon: ShieldCheck,
  },
  {
    title: "24/7 Customer Support",
    description:
      "Our dedicated support team is available anytime to assist buyers and sellers.",
    icon: Headphones,
  },
  {
    title: "Fast Project Delivery",
    description:
      "Get your work completed on time with flexible delivery options from expert freelancers.",
    icon: Clock,
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <Container>

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-semibold uppercase tracking-widest">
            Why Choose DevMarket
          </span>

          <h2 className="mt-3 text-5xl font-bold text-gray-900">
            Everything You Need To Hire
          </h2>

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto">
            Connect with talented freelancers, enjoy secure payments, and
            manage your projects confidently from start to finish.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group bg-white rounded-3xl border border-gray-200 p-8 hover:border-green-500 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition">

                  <Icon
                    size={32}
                    className="text-green-600 group-hover:text-white transition"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-4 text-gray-500 leading-7">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

        {/* Bottom Stats */}
        <div className="mt-20 bg-green-600 rounded-3xl p-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h3 className="text-4xl font-bold text-white">50K+</h3>
            <p className="text-green-100 mt-2">Freelancers</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">20K+</h3>
            <p className="text-green-100 mt-2">Projects</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">15K+</h3>
            <p className="text-green-100 mt-2">Happy Clients</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">99%</h3>
            <p className="text-green-100 mt-2">Success Rate</p>
          </div>

        </div>

      </Container>
    </section>
  );
}