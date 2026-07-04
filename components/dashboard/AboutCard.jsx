"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock3,
  Globe,
  GraduationCap,
  BadgeCheck,
  Award,
  MapPin,
  Mail,
  Phone,
  Briefcase,
  Heart,
  Share2,
  Copy,
  Check,
  ExternalLink,
  Star,
  Users,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Code,
  Palette,
  Zap,
  Shield,
  ThumbsUp,
} from "lucide-react";

// Enhanced data structure
const sellerData = {
  name: "Kashif",
  title: "Full Stack Developer & UI/UX Designer",
  bio: "Hi, I'm Kashif 👋\n\nI specialize in developing modern, fast, and scalable web applications using the latest technologies. I love building clean UI/UX, responsive websites, SaaS products, admin dashboards, and custom web applications.\n\nMy goal is always to deliver high-quality work with excellent communication and on-time delivery.",
  location: "Lahore, Pakistan",
  email: "kashif@example.com",
  phone: "+92 300 1234567",
  memberSince: "August 2024",
  responseTime: "1 Hour",
  languages: ["English", "Urdu", "Arabic (Basic)"],
  sellerLevel: "Level Two Seller",
  totalProjects: 147,
  totalReviews: 89,
  rating: 4.9,
  responseRate: 98,
  skills: [
    "React.js",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Tailwind CSS",
    "MongoDB",
    "GraphQL",
    "AWS",
    "UI/UX Design",
    "Figma",
  ],
  education: {
    degree: "BS Computer Science",
    institution: "Virtual University of Pakistan",
    year: "2021 - 2025",
    gpa: "3.8",
  },
  certifications: [
    {
      name: "Meta Front-End Developer",
      issuer: "Coursera",
      year: "2024",
      credential: "ABC123",
    },
    {
      name: "JavaScript Algorithms & Data Structures",
      issuer: "freeCodeCamp",
      year: "2023",
      credential: "DEF456",
    },
    {
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2024",
      credential: "GHI789",
    },
  ],
  badges: [
    { name: "Top Rated", icon: Star },
    { name: "Quick Responder", icon: Zap },
    { name: "Verified", icon: Shield },
    { name: "100+ Projects", icon: Briefcase },
  ],
};

// Counter animation hook
const useCounter = (target, duration = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const start = 0;
    const end = target;
    const increment = end / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration, isVisible]);

  return { count, ref };
};

export default function AboutCard() {
  const [expandedSections, setExpandedSections] = useState({
    bio: true,
    skills: true,
    education: true,
    certifications: true,
  });
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("about");
  const [showAllSkills, setShowAllSkills] = useState(false);

  const { count: projectCount, ref: projectsRef } = useCounter(sellerData.totalProjects);
  const { count: reviewCount, ref: reviewsRef } = useCounter(sellerData.totalReviews);
  const { count: ratingCount, ref: ratingRef } = useCounter(sellerData.rating * 10, 1500);

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const InfoCard = ({ icon: Icon, label, value, color, delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50/50 p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity`} />
      <div className="relative flex items-start gap-4">
        <div className={`rounded-2xl ${color.replace('from-', 'bg-').replace('to-', '')}/10 p-3.5`}>
          <Icon className={`w-6 h-6 ${color.replace('from-', 'text-').replace('to-', '').split(' ')[0]}`} />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <h4 className="mt-1 text-lg font-bold text-gray-900">{value}</h4>
        </div>
      </div>
    </motion.div>
  );

  const SectionHeader = ({ title, icon: Icon, section, children }) => (
    <div className="space-y-4">
      <button
        onClick={() => toggleSection(section)}
        className="flex w-full items-center justify-between group"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 p-2.5 shadow-lg shadow-emerald-500/20">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        </div>
        <motion.div
          animate={{ rotate: expandedSections[section] ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-full bg-gray-100 p-1.5 group-hover:bg-gray-200 transition-colors"
        >
          <ChevronDown className="w-4 h-4 text-gray-600" />
        </motion.div>
      </button>
      <AnimatePresence>
        {expandedSections[section] && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      {/* Main Card */}
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg shadow-gray-100/50 transition-all hover:shadow-xl">
        
        {/* Decorative Gradient Header */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 opacity-5" />
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 opacity-10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 opacity-10 blur-3xl" />

        <div className="relative p-8">
          {/* Header with Cover */}
          <div className="relative">
            {/* Profile Cover */}
            <div className="absolute -top-8 left-0 right-0 h-24 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 opacity-10" />
            
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex items-center gap-6">
                {/* Avatar with Badge */}
                <div className="relative">
                  <div className="relative h-24 w-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 p-1 shadow-lg shadow-emerald-500/20">
                    <div className="flex h-full w-full items-center justify-center rounded-xl bg-white text-4xl font-bold text-gray-900">
                      {sellerData.name[0]}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 rounded-full bg-emerald-500 p-1.5 border-2 border-white">
                    <BadgeCheck className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="text-3xl font-bold text-gray-900">
                      {sellerData.name}
                    </h1>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-600">
                      <Sparkles className="w-3.5 h-3.5" />
                      {sellerData.sellerLevel}
                    </span>
                  </div>
                  <p className="mt-1 text-gray-600">{sellerData.title}</p>
                  <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {sellerData.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      {sellerData.rating} ({sellerData.totalReviews} reviews)
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:bg-emerald-600 hover:shadow-emerald-500/40"
                >
                  <MessageCircle className="w-4 h-4" />
                  Contact Me
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-600 transition-all hover:border-gray-300 hover:bg-gray-50"
                  onClick={() => copyToClipboard(sellerData.email)}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied!" : "Share"}
                </motion.button>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div ref={projectsRef} className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-4 text-center">
              <p className="text-sm font-medium text-emerald-700">Projects</p>
              <p className="text-2xl font-bold text-emerald-900">{projectCount}+</p>
            </div>
            <div ref={reviewsRef} className="rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 p-4 text-center">
              <p className="text-sm font-medium text-blue-700">Reviews</p>
              <p className="text-2xl font-bold text-blue-900">{reviewCount}+</p>
            </div>
            <div ref={ratingRef} className="rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50 p-4 text-center">
              <p className="text-sm font-medium text-amber-700">Rating</p>
              <p className="text-2xl font-bold text-amber-900">{(ratingCount / 10).toFixed(1)}</p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-4 text-center">
              <p className="text-sm font-medium text-purple-700">Response Rate</p>
              <p className="text-2xl font-bold text-purple-900">{sellerData.responseRate}%</p>
            </div>
          </div>

          {/* Badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            {sellerData.badges.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gray-100/80 px-3 py-1.5 text-xs font-medium text-gray-700 backdrop-blur-sm border border-white/50"
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-500" />
                  {badge.name}
                </motion.span>
              );
            })}
          </div>

          {/* Tabs */}
          <div className="mt-8 border-b border-gray-200">
            <div className="flex gap-1">
              {["about", "skills", "education", "certifications"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 text-sm font-medium capitalize transition-all ${
                    activeTab === tab
                      ? "border-b-2 border-emerald-500 text-emerald-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="mt-8 space-y-8">
            {/* About / Bio */}
            {activeTab === "about" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-gray max-w-none"
              >
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {sellerData.bio}
                </p>

                {/* Info Cards */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <InfoCard
                    icon={Calendar}
                    label="Member Since"
                    value={sellerData.memberSince}
                    color="from-emerald-500 to-teal-500"
                    delay={0.1}
                  />
                  <InfoCard
                    icon={Clock3}
                    label="Avg. Response Time"
                    value={sellerData.responseTime}
                    color="from-blue-500 to-cyan-500"
                    delay={0.2}
                  />
                  <InfoCard
                    icon={Globe}
                    label="Languages"
                    value={sellerData.languages.join(", ")}
                    color="from-amber-500 to-orange-500"
                    delay={0.3}
                  />
                  <InfoCard
                    icon={BadgeCheck}
                    label="Seller Level"
                    value={sellerData.sellerLevel}
                    color="from-purple-500 to-pink-500"
                    delay={0.4}
                  />
                </div>
              </motion.div>
            )}

            {/* Skills */}
            {activeTab === "skills" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex flex-wrap gap-2.5">
                  {(showAllSkills ? sellerData.skills : sellerData.skills.slice(0, 6)).map((skill, idx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-600 hover:shadow-sm"
                    >
                      <Code className="w-3.5 h-3.5" />
                      {skill}
                    </motion.span>
                  ))}
                </div>
                {sellerData.skills.length > 6 && (
                  <button
                    onClick={() => setShowAllSkills(!showAllSkills)}
                    className="mt-4 text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  >
                    {showAllSkills ? "Show Less" : `Show ${sellerData.skills.length - 6} More Skills`}
                  </button>
                )}
              </motion.div>
            )}

            {/* Education */}
            {activeTab === "education" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-gray-100 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 p-6"
              >
                <div className="flex items-start gap-5">
                  <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 p-3 shadow-lg shadow-indigo-500/20">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">
                      {sellerData.education.degree}
                    </h3>
                    <p className="text-gray-600">{sellerData.education.institution}</p>
                    <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                      <span>{sellerData.education.year}</span>
                      <span>•</span>
                      <span>GPA: {sellerData.education.gpa}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Certifications */}
            {activeTab === "certifications" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                {sellerData.certifications.map((cert, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 transition-all hover:border-emerald-200 hover:bg-emerald-50/30 hover:shadow-sm"
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-gradient-to-br from-emerald-400 to-teal-400 p-2.5 text-white shadow-lg shadow-emerald-400/20">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                        <p className="text-sm text-gray-500">{cert.issuer}</p>
                        <p className="text-xs text-gray-400 mt-1">{cert.year} • Credential: {cert.credential}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                        Verified
                      </span>
                      <ExternalLink className="w-4 h-4 text-gray-400 opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Footer Contact */}
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-1">
            <div className="rounded-xl bg-white/95 p-6 backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    {sellerData.email}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    {sellerData.phone}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5 text-emerald-500" />
                  <span className="font-medium text-gray-900">100% Satisfaction Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}