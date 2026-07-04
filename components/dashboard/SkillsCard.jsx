"use client";

import {
  Code2,
  Globe,
  Award,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const skills = [
  "Next.js",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",
  "REST API",
  "Git",
];

const languages = [
  {
    name: "English",
    level: "Fluent",
    progress: 90,
  },
  {
    name: "Urdu",
    level: "Native",
    progress: 100,
  },
];

const achievements = [
  "Top Rated Seller",
  "100+ Projects Completed",
  "95% Job Success",
  "Fast Delivery",
];

export default function SkillsCard() {
  return (
    <div className="space-y-6">

      {/* Skills */}

      <div className="bg-white rounded-3xl border shadow-sm p-6">

        <div className="flex items-center gap-2 mb-6">

          <Code2 className="text-green-600" />

          <h2 className="text-xl font-bold">
            Skills
          </h2>

        </div>

        <div className="flex flex-wrap gap-3">

          {skills.map((skill) => (

            <span
              key={skill}
              className="px-4 py-2 rounded-full bg-green-50 text-green-700 font-medium border border-green-200 hover:bg-green-600 hover:text-white transition cursor-pointer"
            >
              {skill}
            </span>

          ))}

        </div>

      </div>

      {/* Languages */}

      <div className="bg-white rounded-3xl border shadow-sm p-6">

        <div className="flex items-center gap-2 mb-6">

          <Globe className="text-blue-600" />

          <h2 className="text-xl font-bold">
            Languages
          </h2>

        </div>

        <div className="space-y-5">

          {languages.map((lang) => (

            <div key={lang.name}>

              <div className="flex justify-between mb-2">

                <span className="font-semibold">
                  {lang.name}
                </span>

                <span className="text-gray-500 text-sm">
                  {lang.level}
                </span>

              </div>

              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">

                <div
                  className="h-full bg-green-600 rounded-full"
                  style={{
                    width: `${lang.progress}%`,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Achievements */}

      <div className="bg-white rounded-3xl border shadow-sm p-6">

        <div className="flex items-center gap-2 mb-6">

          <Award className="text-yellow-500" />

          <h2 className="text-xl font-bold">
            Achievements
          </h2>

        </div>

        <div className="space-y-4">

          {achievements.map((item) => (

            <div
              key={item}
              className="flex items-center gap-3"
            >

              <CheckCircle2
                size={20}
                className="text-green-600"
              />

              <span>
                {item}
              </span>

            </div>

          ))}

        </div>

      </div>

      {/* Profile Completion */}

      <div className="bg-white rounded-3xl border shadow-sm p-6">

        <div className="flex items-center justify-between mb-5">

          <div className="flex items-center gap-2">

            <TrendingUp className="text-purple-600" />

            <h2 className="text-xl font-bold">
              Profile Completion
            </h2>

          </div>

          <span className="font-bold text-green-600">
            90%
          </span>

        </div>

        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">

          <div
            className="h-full bg-green-600 rounded-full"
            style={{
              width: "90%",
            }}
          />

        </div>

        <p className="text-gray-500 text-sm mt-4">
          Complete your profile to improve visibility and attract more buyers.
        </p>

      </div>

      {/* Quick Stats */}

      <div className="bg-white rounded-3xl border shadow-sm p-6">

        <h2 className="text-xl font-bold mb-6">
          Quick Stats
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between">

            <span className="text-gray-500">
              Active Gigs
            </span>

            <strong>12</strong>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              Completed Orders
            </span>

            <strong>186</strong>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              Reviews
            </span>

            <strong>421</strong>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              Response Rate
            </span>

            <strong>99%</strong>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              On-Time Delivery
            </span>

            <strong>98%</strong>

          </div>

        </div>

      </div>

    </div>
  );
}