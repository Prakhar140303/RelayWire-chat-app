import React, { useState } from "react";
import { userAuthStore } from "../store/useAuthStore";
import { Camera, Mail, User } from "lucide-react";

function ProfilePage() {
  const { authUser, isUpdatingProfile, updateProfile } = userAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return console.warn("No file selected");

    const reader = new FileReader();
    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
    reader.readAsDataURL(file);
  };

  const profilePic = selectedImg || authUser?.profilePic || "/avatar.png";

  return (
    <div className="h-screen pt-20">
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-base-300 rounded-xl p-6 space-y-8 shadow-md">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-2xl font-semibold">Profile</h1>
            <p className="mt-2 text-zinc-400">Your profile information</p>
          </div>

          {/* Avatar upload */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img
                src={profilePic}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-zinc-600"
              />
              <label
                htmlFor="avatar-upload"
                className={`absolute bottom-0 right-0 bg-base-content p-2 rounded-full cursor-pointer transition-all duration-200 ${
                  isUpdatingProfile
                    ? "animate-pulse pointer-events-none opacity-70"
                    : "hover:scale-105"
                }`}
              >
                <Camera className="w-5 h-5 text-base-200" />
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                  disabled={isUpdatingProfile}
                />
              </label>
            </div>
            <p className="text-sm text-zinc-400">
              {isUpdatingProfile
                ? "Uploading..."
                : "Click the camera icon to update your photo"}
            </p>
          </div>

          {/* User Info */}
          <div className="space-y-6">
            <InfoField
              icon={<User className="w-4 h-4" />}
              label="Full Name"
              value={authUser?.fullName || "—"}
            />
            <InfoField
              icon={<Mail className="w-4 h-4" />}
              label="Email Address"
              value={authUser?.email || "—"}
            />
          </div>

          {/* Account Info */}
          <div className="mt-6 bg-base-300 rounded-xl p-6 border border-zinc-700">
            <h2 className="text-lg font-medium mb-4">Account Information</h2>
            <div className="space-y-3 text-sm">
              <InfoRow
                label="Member Since"
                value={authUser?.createdAt?.split("T")[0] || "—"}
              />
              <InfoRow label="Account Status" value="Active" valueClass="text-green-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Reusable subcomponents for cleaner code */
const InfoField = ({ icon, label, value }) => (
  <div className="space-y-1.5">
    <div className="text-sm text-zinc-400 flex items-center gap-2">{icon}</div>
    <label className="block text-sm text-zinc-400">{label}</label>
    <p className="px-4 py-2.5 bg-base-200 rounded-lg border border-zinc-700">
      {value}
    </p>
  </div>
);

const InfoRow = ({ label, value, valueClass = "" }) => (
  <div className="flex items-center justify-between py-2 border-b border-zinc-700 last:border-none">
    <span>{label}</span>
    <span className={valueClass}>{value}</span>
  </div>
);

export default ProfilePage;
