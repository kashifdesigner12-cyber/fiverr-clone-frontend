"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import ProgressBar from "@/components/createGig/ProgressBar";
import GigBasicInfo from "@/components/createGig/GigBasicInfo";
import GigPricing from "@/components/createGig/GigPricing";
import GigGallery from "@/components/createGig/GigGallery";
import GigRequirements from "@/components/createGig/GigRequirements";
import GigPublish from "@/components/createGig/GigPublish";

export default function CreateGigPage() {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">

        {/* Header */}
        <section className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-6 py-10">

            <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">
              <Link href="/" className="hover:text-green-600 transition">
                Home
              </Link>

              <ChevronRight size={16} />

              <Link href="/seller" className="hover:text-green-600 transition">
                Seller
              </Link>

              <ChevronRight size={16} />

              <span className="font-medium text-gray-900">
                Create Gig
              </span>
            </div>

            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Create a New Gig
              </h1>

              <p className="mt-4 text-lg text-gray-600 leading-8">
                Add your service details, pricing, gallery, and requirements to
                publish your gig and start receiving orders from clients.
              </p>
            </div>

          </div>
        </section>

        {/* Progress */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          <ProgressBar currentStep={currentStep} />
        </div>

        {/* Current Step */}
        <div className="pb-12">

          {currentStep === 1 && (
            <GigBasicInfo
              nextStep={nextStep}
            />
          )}

          {currentStep === 2 && (
            <GigPricing
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {currentStep === 3 && (
            <GigGallery
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {currentStep === 4 && (
            <GigRequirements
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {currentStep === 5 && (
            <GigPublish
              prevStep={prevStep}
            />
          )}

        </div>

      </main>

      <Footer />
    </>
  );
}