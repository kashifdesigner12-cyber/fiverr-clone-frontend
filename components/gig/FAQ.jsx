"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What do I need to provide before you start?",
    answer:
      "Please provide your project requirements, content, logo, branding guidelines, and any reference websites. The more details you provide, the better the final result will be.",
  },
  {
    question: "Will my website be mobile responsive?",
    answer:
      "Yes. Every website is fully responsive and optimized for desktop, tablet, and mobile devices.",
  },
  {
    question: "Do you provide source code?",
    answer:
      "Absolutely. You'll receive the complete source code along with all project files after delivery.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. I can redesign your current website with a modern UI, better performance, and improved user experience.",
  },
  {
    question: "Do you offer support after delivery?",
    answer:
      "Yes. I provide free support for minor issues after delivery. Long-term maintenance is also available.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        Frequently Asked Questions
      </h2>

      <div className="space-y-5">
        {faqs.map((faq, index) => {
          const active = open === index;

          return (
            <div
              key={index}
              className="rounded-2xl border border-gray-200 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpen(active ? -1 : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-green-50 transition"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </h3>

                {active ? (
                  <ChevronUp size={22} className="text-green-600" />
                ) : (
                  <ChevronDown size={22} className="text-gray-500" />
                )}
              </button>

              <div
                className={`grid transition-all duration-300 ${
                  active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-gray-600 leading-8">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}

      <div className="mt-10 rounded-2xl bg-green-50 border border-green-100 p-6 flex flex-col md:flex-row items-center justify-between gap-5">
        <div>
          <h3 className="text-xl font-bold text-green-700">
            Still have questions?
          </h3>

          <p className="text-gray-600 mt-2">
            Send a message and I'll respond as soon as possible.
          </p>
        </div>

        <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition hover:shadow-lg">
          Contact Seller
        </button>
      </div>
    </section>
  );
}
