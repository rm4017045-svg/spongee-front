"use client";

import { useStateProvider } from "../context/StateContext";
import { reducerCases } from "../context/constants";
import { HOST, SET_USER_INFO, SET_USER_IMAGE } from "../utils/constants";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiEdit2,
  FiCheck,
  FiCamera,
} from "react-icons/fi";
import Spinner from "../components/ui/Spinner";

function Profile() {
  const router = useRouter();
  const [{ userInfo }, dispatch] = useStateProvider();
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageHover, setImageHover] = useState(false);
  const [image, setImage] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notification, setNotification] = useState({ message: "", type: "" });

  const [data, setData] = useState({
    userName: "",
    fullName: "",
    description: "",
    phone: "",
    role: "NORMAL",
  });

  useEffect(() => {
    if (userInfo) {
      const handleData = {
        userName: userInfo.username || "",
        fullName: userInfo.fullName || "",
        description: userInfo.description || "",
        phone: userInfo.phone || "",
        role: userInfo.role || "NORMAL",
      };
      setData(handleData);
      setImage(userInfo.imageName || userInfo.image || null);
      setIsLoaded(true);
    }
  }, [userInfo]);

  // Show notification function
  const showNotificationMessage = (message, type) => {
    setNotification({ message, type });
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  // Helper function to get image source safely
  const getImageSrc = (imageData) => {
    if (!imageData) return null;

    if (imageData instanceof File) {
      return URL.createObjectURL(imageData);
    }

    if (typeof imageData === "string") {
      if (
        imageData.startsWith("https://lh3.googleusercontent.com/") ||
        imageData.startsWith("https://") ||
        imageData.startsWith("http://")
      ) {
        return imageData;
      }

      if (imageData.includes("://")) {
        return imageData;
      }

      if (imageData.startsWith("/Uploads/") || imageData.includes("Uploads/")) {
        return imageData.startsWith("http")
          ? imageData
          : `${HOST}${imageData.startsWith("/") ? "" : "/"}${imageData}`;
      }

      if (imageData.startsWith("/")) {
        return `${HOST}${imageData}`;
      }

      return imageData;
    }

    return null;
  };

  // Helper function to check if image is valid
  const isValidImageUrl = (url) => {
    if (!url || typeof url !== "string") return false;

    return (
      url.startsWith("data:image/") ||
      url.startsWith("blob:") ||
      url.startsWith("http://") ||
      url.startsWith("https://") ||
      url.startsWith("/")
    );
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileType = file.type;
    const validImageTypes = [
      "image/gif",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (validImageTypes.includes(fileType)) {
      setImage(file);
      setImageError(false);
      setErrorMessage("");
    } else {
      setErrorMessage(
        "Please choose an image in GIF, JPEG, PNG, or WebP format"
      );
    }
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (e) => {
    if (userInfo?.role !== "SELLER") {
      setData({ ...data, role: e.target.checked ? "SELLER" : "NORMAL" });
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const setProfile = async () => {
    setIsLoading(true);
    setErrorMessage("");

    if (!data.userName || !data.fullName) {
      setErrorMessage("Please enter username and full name");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        SET_USER_INFO,
        { ...data },
        { withCredentials: true }
      );

      if (response.data.userNameError) {
        throw new Error("Please enter a unique username");
      }

      let imageUrl = userInfo.imageName || userInfo.image;

      if (image && image instanceof File) {
        const formData = new FormData();
        formData.append("images", image);
        const {
          data: { img },
        } = await axios.post(SET_USER_IMAGE, formData, {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        });
        imageUrl = img;
      }

      dispatch({
        type: reducerCases.SET_USER,
        userInfo: {
          ...userInfo,
          ...data,
          imageName: imageUrl,
          image: imageUrl,
        },
      });

      // Show success notification
      showNotificationMessage(
        "Your profile has been updated successfully!",
        "success"
      );
    } catch (err) {
      console.error("Profile update error:", err);
      setErrorMessage(
        err.message || "An error occurred while updating the profile"
      );
      // Show error notification
      showNotificationMessage(
        err.message || "An error occurred while updating the profile",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner />
      </div>
    );
  }

  const imageSrc = getImageSrc(image);
  const shouldShowImage = imageSrc && isValidImageUrl(imageSrc) && !imageError;

  return (
    <div className="min-h-screen bg-gradient-to-br from-main/10 to-seventh/10 py-16 px-4 sm:px-6">
      {/* Notification Toast */}
      {showNotification && (
        <div
          className={`fixed top-6 right-6 z-50 transform transition-all duration-300 ${
            showNotification ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div
            className={`rounded-lg shadow-lg px-6 py-4 text-white flex items-center ${
              notification.type === "success" ? "bg-green-500" : "bg-red-500"
            }`}
          >
            <FiCheck className="mr-2 text-xl" />
            <span>{notification.message}</span>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-main">Profile</h1>
          <p className="mt-2 text-gray-700">
            Complete your profile to take advantage of all features
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-second to-seventh p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center">
              <div
                className="relative mb-4 md:mb-0 md:mr-6 cursor-pointer group"
                onMouseEnter={() => setImageHover(true)}
                onMouseLeave={() => setImageHover(false)}
              >
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg relative overflow-hidden">
                  {shouldShowImage ? (
                    <Image
                      src={imageSrc}
                      alt="Profile"
                      fill
                      className="rounded-full object-cover"
                      onError={handleImageError}
                      sizes="(max-width: 128px) 100vw, 128px"
                      priority
                    />
                  ) : (
                    <div className="w-full h-full bg-seventh flex items-center justify-center">
                      <span className="text-5xl text-white font-bold">
                        {userInfo?.email?.[0]?.toUpperCase() || "U"}
                      </span>
                    </div>
                  )}
                  {!isLoading && (
                    <div
                      className={`absolute inset-0 bg-black bg-opacity-40 rounded-full flex items-center justify-center transition-opacity duration-300 ${
                        imageHover ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <FiCamera className="text-white text-2xl" />
                      <input
                        type="file"
                        onChange={handleFile}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        name="profileImage"
                        disabled={isLoading}
                        accept="image/*"
                      />
                    </div>
                  )}
                  {isLoading && (
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                      <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-white">
                  {data.fullName || "Username"}
                </h2>
                {data.userName && (
                  <p className="text-indigo-100 mt-1">@{data.userName}</p>
                )}

                <div className="mt-3 flex flex-wrap justify-center md:justify-start gap-2">
                  <div className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm text-black flex items-center">
                    <FiMail className="mr-1" />
                    <span>{userInfo?.email || "example@email.com"}</span>
                  </div>
                  {data.phone && (
                    <div className="bg-white text-black bg-opacity-20 px-3 py-1 rounded-full text-sm flex items-center">
                      <FiPhone className="mr-1" />
                      <span>{data.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="p-6 md:p-8">
            {errorMessage && (
              <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="block text-gray-700 font-medium">
                  Username <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="userName"
                    value={data.userName}
                    onChange={handleChange}
                    className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500 transition"
                    placeholder="Username"
                    disabled={isLoading}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-gray-700 font-medium">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="fullName"
                    value={data.fullName}
                    onChange={handleChange}
                    className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500 transition"
                    placeholder="Full Name"
                    disabled={isLoading}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-gray-700 font-medium">
                  Phone Number
                </label>
                <div className="relative">
                  <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={data.phone}
                    onChange={handleChange}
                    className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500 transition"
                    placeholder="Phone Number"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-gray-700 font-medium">Role</label>
                <div className="p-3 border border-gray-300 rounded-lg">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="sellerRole"
                      checked={data.role === "SELLER"}
                      onChange={handleRoleChange}
                      className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                      disabled={isLoading || userInfo?.role === "SELLER"}
                    />
                    <label
                      htmlFor="sellerRole"
                      className={`ml-3 text-gray-700 ${
                        userInfo?.role === "SELLER" ? "opacity-50" : ""
                      }`}
                    >
                      I want to be a partner
                    </label>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">
                    {userInfo?.role === "SELLER"
                      ? "You are already a partner and cannot return to being a regular user"
                      : "You can offer and sell your services to others"}
                  </p>
                </div>
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="block text-gray-700 font-medium">
                  Description
                </label>
                <textarea
                  name="description"
                  value={data.description}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500 transition h-32"
                  placeholder="Write a description about yourself (optional)"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={setProfile}
                disabled={isLoading}
                className={`px-6 py-3 rounded-lg font-medium text-white flex items-center ${
                  isLoading
                    ? "bg-gray-400"
                    : "bg-fourth hover:bg-fifth transition"
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <FiCheck className="mr-2" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
