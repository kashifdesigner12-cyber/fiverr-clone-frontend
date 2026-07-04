"use client";

import { useState } from "react";

export default function SellerProfile() {
  const [coverImage, setCoverImage] = useState("/images/cover.jpg");
  const [profileImage, setProfileImage] = useState("/images/avatar.jpg");

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverImage(URL.createObjectURL(file));
    }
  };

  const handleProfileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">

      {/* COVER */}
      <div className="relative w-full h-60 overflow-hidden rounded-xl">
        <img
          src={coverImage}
          alt="cover"
          className="w-full h-full object-cover"
        />

        <label className="absolute bottom-3 right-3 bg-black/60 text-white px-3 py-2 rounded cursor-pointer">
          Change Cover
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleCoverChange}
          />
        </label>
      </div>

      {/* PROFILE */}
      <div className="relative -mt-12 ml-6 w-28 h-28">
        <img
          src={profileImage}
          alt="profile"
          className="w-28 h-28 rounded-full border-4 border-white object-cover"
        />

        <label className="absolute bottom-0 right-0 bg-green-600 text-white p-2 rounded-full cursor-pointer">
          +
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleProfileChange}
          />
        </label>
      </div>

    </div>
  );
}