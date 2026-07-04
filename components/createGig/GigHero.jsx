"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  FilePlus2, 
  CheckCircle, 
  ArrowRight, 
  Sparkles,
  Globe,
  Users,
  Shield,
  Clock,
  TrendingUp,
  Award,
  Star,
  Zap
} from "lucide-react";

export default function GigHero({ onStart }) {
  const [isHovered, setIsHovered] = useState(false);

  const features = [
    { icon: Sparkles, text: "Free to create", color: "text-emerald-300" },
    { icon: Users, text: "Reach millions of buyers", color: "text-emerald-300" },
    { icon: Shield, text: "Secure payments", color: "text-emerald-300" },
    { icon: Clock, text: "Publish in minutes", color: "text-emerald-300" },
  ];

  const stats = [
    { value: "5M+", label: "Active Buyers", icon: Users },
    { value: "250K+", label: "Freelancers", icon: TrendingUp },
    { value: "160+", label: "Countries", icon: Globe },
    { value: "24/7", label: "Support", icon: Clock },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#013914] via-[#014d1a] to-[#013914] py-16 sm:py-20 lg:py-28">
      {/* Background Animations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-emerald-500/20 blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-emerald-400/10 blur-[140px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-400/5 blur-3xl" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(to right, white 1px, transparent 1px),
              linear-gradient(to bottom, white 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Floating Circles */}
        <div className="absolute top-20 left-10 h-2 w-2 rounded-full bg-emerald-400/50 animate-ping" />
        <div className="absolute bottom-32 right-20 h-3 w-3 rounded-full bg-emerald-300/40 animate-ping delay-300" />
        <div className="absolute top-1/2 left-1/4 h-1.5 w-1.5 rounded-full bg-green-300/30 animate-ping delay-700" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 text-emerald-300 px-5 py-2.5 rounded-full font-semibold text-sm"
            >
              <FilePlus2 size={18} />
              Create Your First Gig
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight"
            >
              Start Selling
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
                Your Skills
              </span>
              <br />
              Today.
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-4 text-base sm:text-lg text-emerald-100/80 leading-relaxed"
            >
              Create a professional gig, showcase your expertise and
              connect with clients from around the world.
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="rounded-full bg-emerald-500/20 p-1.5 group-hover:bg-emerald-500/30 transition">
                      <CheckCircle size={18} className="text-emerald-400" />
                    </div>
                    <span className="text-emerald-100 text-sm sm:text-base">
                      {feature.text}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 flex items-center gap-4 text-emerald-200/60 text-xs"
            >
              <div className="flex items-center gap-1">
                <Star size={12} className="fill-amber-400 text-amber-400" />
                <span>4.8/5 from 10K+ reviews</span>
              </div>
              <div className="w-px h-4 bg-emerald-500/20" />
              <div className="flex items-center gap-1">
                <Shield size={12} />
                <span>100% Secure</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl">
              <div className="bg-white rounded-2xl p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="rounded-xl bg-emerald-100 p-2.5">
                    <Sparkles size={20} className="text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Why Create A Gig?
                  </h3>
                </div>

                <p className="text-gray-600 leading-relaxed">
                  Your gig is your online service page where buyers
                  discover your skills and place orders.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-2xl p-4 text-center hover:shadow-md transition"
                      >
                        <div className="flex items-center justify-center gap-1">
                          <Icon size={16} className="text-emerald-600" />
                          <h4 className="text-xl font-bold text-emerald-600">
                            {stat.value}
                          </h4>
                        </div>
                        <p className="mt-1 text-xs text-gray-600">
                          {stat.label}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Benefits */}
                <div className="mt-6 space-y-2 bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Award size={16} className="text-emerald-600" />
                    <span>Top Rated Seller Program</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Shield size={16} className="text-emerald-600" />
                    <span>Payment Protection</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Zap size={16} className="text-emerald-600" />
                    <span>Fast & Secure Transactions</span>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  onClick={onStart}
                  className="mt-6 w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/20 hover:shadow-xl"
                >
                  <span>Let's Build Your Gig</span>
                  <motion.div
                    animate={{ x: isHovered ? 5 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight size={20} />
                  </motion.div>
                </motion.button>

                <p className="mt-3 text-center text-xs text-gray-500">
                  No credit card required • Free to create
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}