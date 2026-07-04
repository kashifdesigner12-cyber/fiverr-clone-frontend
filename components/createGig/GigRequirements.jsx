"use client";

import {
  ClipboardList,
  HelpCircle,
  Clock3,
  FileText,
  Plus,
} from "lucide-react";

export default function GigRequirements({ nextStep, prevStep }) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}

        <div className="mb-10">
          <h2 className="text-4xl font-bold text-black">Buyer Requirements</h2>

          <p className="mt-3 text-black">
            Collect all the information you need before starting the order.
          </p>
        </div>

        <div className="space-y-8">
          {/* Requirement 1 */}

          <div className="bg-white rounded-3xl border shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <ClipboardList className="text-green-600" size={28} />

              <h3 className="text-2xl font-bold text-black">
                Requirement Questions
              </h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="font-semibold text-black">Question 1</label>

                <input
                  type="text"
                  placeholder="What is your business name?"
                  className="mt-2 w-full border rounded-xl bg-white text-black placeholder:text-gray-400 p-4 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="font-semibold text-black">Question 2</label>

                <input
                  type="text"
                  placeholder="Please provide project details."
                  className="mt-2 w-full border rounded-xl bg-white text-black placeholder:text-gray-400 p-4 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <button className="flex items-center gap-2 text-green-600 font-semibold hover:text-green-700">
                <Plus size={18} />
                Add Another Question
              </button>
            </div>
          </div>

          {/* FAQ */}

          <div className="bg-white rounded-3xl border shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <HelpCircle className="text-green-600" size={28} />

              <h3 className="text-2xl font-bold text-black">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Question"
                className="w-full border rounded-xl bg-white text-black placeholder:text-gray-400 p-4 outline-none focus:ring-2 focus:ring-green-500"
              />

              <textarea
                rows={4}
                placeholder="Answer..."
                className="w-full border rounded-xl bg-white text-black placeholder:text-gray-400 p-4 resize-none outline-none focus:ring-2 focus:ring-green-500"
              />

              <button className="flex items-center gap-2 text-green-600 font-semibold">
                <Plus size={18} />
                Add FAQ
              </button>
            </div>
          </div>

          {/* Delivery */}

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl border shadow-sm p-8">
              <div className="flex items-center gap-3 mb-5">
                <Clock3 className="text-green-600" size={24} />

                <h3 className="text-xl font-bold text-black">
                  Delivery Instructions
                </h3>
              </div>

              <textarea
                rows={6}
                placeholder="Explain how you'll deliver the project..."
                className="w-full border rounded-xl bg-white text-black placeholder:text-gray-400 p-4 resize-none outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="bg-white rounded-3xl border shadow-sm p-8">
              <div className="flex items-center gap-3 mb-5">
                <FileText className="text-green-600" size={24} />

                <h3 className="text-xl font-bold text-black">
                  Additional Notes
                </h3>
              </div>

              <textarea
                rows={6}
                placeholder="Anything buyers should know..."
                className="w-full border rounded-xl bg-white text-black placeholder:text-gray-400 p-4 resize-none outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* Tips */}

          <div className="bg-green-50 border border-green-200 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-green-700">💡 Pro Tips</h3>

            <ul className="mt-5 space-y-3 text-black">
              <li>✅ Ask only necessary questions.</li>

              <li>✅ Request logo, text or branding if needed.</li>

              <li>✅ Keep questions simple and easy.</li>

              <li>✅ Mention delivery expectations clearly.</li>
            </ul>
          </div>

          {/* Buttons */}

          <div className="flex justify-between pt-8 border-t">
            <button
              onClick={prevStep}
              className="px-8 py-4 border rounded-xl text-black font-semibold hover:bg-gray-100 transition"
            >
              ← Back
            </button>

            <button
              onClick={nextStep}
              className="px-10 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition"
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
