"use client";

import Image from "next/image";
import {
  Camera,
  Star,
  MapPin,
  Edit,
  CheckCircle,
} from "lucide-react";

export default function ProfileHeader() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border shadow-sm">

      {/* Cover */}

      <div className="relative h-64">

        <Image
          src="/images/cover.jpg"
          alt="cover"
          fill
          className="object-cover"
        />

        <button className="absolute top-5 right-5 bg-white p-3 rounded-xl shadow">

          <Camera size={18} />

        </button>

      </div>

      {/* Profile */}

      <div className="px-8 pb-8">

        <div className="-mt-16 flex flex-col lg:flex-row lg:items-end lg:justify-between">

          <div className="flex items-end gap-5">

            <div className="relative">

              <Image
                src="/images/avatar.jpg"
                alt="profile"
                width={140}
                height={140}
                className="rounded-full border-[6px] border-white object-cover"
              />

              <span className="absolute bottom-3 right-3 w-6 h-6 rounded-full bg-green-500 border-4 border-white"></span>

            </div>

            <div className="pb-3">

              <h2 className="text-3xl font-bold flex items-center gap-2">

                Kashif Raza

                <CheckCircle
                  className="text-green-500"
                  size={22}
                />

              </h2>

              <p className="text-gray-500 mt-2">
                Full Stack Web Developer
              </p>

              <div className="flex gap-5 mt-4 text-sm text-gray-600">

                <div className="flex items-center gap-1">

                  <MapPin size={16} />

                  Pakistan

                </div>

                <div className="flex items-center gap-1">

                  <Star
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  4.9 (421 Reviews)

                </div>

              </div>

            </div>

          </div>

          <button className="mt-6 lg:mt-0 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl flex items-center gap-2">

            <Edit size={18} />

            Edit Profile

          </button>

        </div>

      </div>

    </div>
  );
}