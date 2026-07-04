"use client";

import {
  FileText,
  DollarSign,
  Image as ImageIcon,
  ClipboardList,
  Rocket,
} from "lucide-react";

const steps = [
  {
    id: "basic-info",
    title: "Basic Info",
    icon: FileText,
  },
  {
    id: "pricing",
    title: "Pricing",
    icon: DollarSign,
  },
  {
    id: "gallery",
    title: "Gallery",
    icon: ImageIcon,
  },
  {
    id: "requirements",
    title: "Requirements",
    icon: ClipboardList,
  },
  {
    id: "publish",
    title: "Publish",
    icon: Rocket,
  },
];

export default function ProgressBar({ currentStep = 1 }) {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="sticky top-20 z-30 border-b bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex items-center justify-between overflow-x-auto scrollbar-hide">

          {steps.map((step, index) => {
            const Icon = step.icon;
            const active = currentStep >= index + 1;

            return (
              <div
                key={step.id}
                className="flex flex-1 items-center min-w-max"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection(step.id)}
                  className="group flex flex-col items-center"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full shadow-md transition-all duration-300
                    ${
                      active
                        ? "scale-110 bg-green-600 text-white"
                        : "bg-gray-100 text-black group-hover:bg-green-100"
                    }`}
                  >
                    <Icon
                      size={28}
                      className={active ? "text-white" : "text-black"}
                    />
                  </div>

                  <p
                    className={`mt-3 whitespace-nowrap font-semibold transition
                    ${
                      active
                        ? "text-green-600"
                        : "text-gray-700 group-hover:text-green-600"
                    }`}
                  >
                    {step.title}
                  </p>
                </button>

                {index !== steps.length - 1 && (
                  <div className="mx-4 h-1 flex-1 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className={`h-full bg-green-600 transition-all duration-500 ${
                        currentStep > index + 1
                          ? "w-full"
                          : "w-0"
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}