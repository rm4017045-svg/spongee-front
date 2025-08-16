// src/app/seller/gigs/page.js
"use client";
import Spinner from "@/app/components/ui/Spinner";
import { GET_USER_GIGS_ROUTE, GIG_ROUTES } from "../../utils/constants";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  FaClock,
  FaEdit,
  FaMoneyBillWave,
  FaTag,
  FaSpinner,
  FaTrash,
  FaExclamationTriangle,
  FaTimes,
  FaCheck,
  FaExclamationCircle,
} from "react-icons/fa";

// Toast Notification Component
const Toast = ({ message, type, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000); // Auto close after 5 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const toastStyles = {
    success: "bg-green-500 border-green-400",
    error: "bg-red-500 border-red-400",
    info: "bg-blue-500 border-blue-400",
  };

  const iconMap = {
    success: <FaCheck className="text-white" />,
    error: <FaExclamationCircle className="text-white" />,
    info: <FaExclamationCircle className="text-white" />,
  };

  return (
    <div className="fixed top-4 right-4 z-[9999] animate-slide-in">
      <div
        className={`${toastStyles[type]} border-l-4 rounded-lg shadow-lg p-4 max-w-sm w-full`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex-shrink-0 mr-3">{iconMap[type]}</div>
            <div className="text-white font-medium text-sm">{message}</div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors ml-3"
          >
            <FaTimes size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

// Delete Confirmation Modal Component
const DeleteModal = ({ isOpen, onClose, onConfirm, gigTitle, isDeleting }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            disabled={isDeleting}
          >
            <FaTimes size={20} />
          </button>

          {/* Modal Content */}
          <div className="p-6 text-center">
            {/* Warning Icon */}
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
              <FaExclamationTriangle className="h-8 w-8 text-red-600" />
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              تأكيد حذف الخدمة
            </h3>

            {/* Description */}
            <p className="text-gray-600 mb-2">
              هل أنت متأكد من أنك تريد حذف هذه الخدمة؟
            </p>
            <p className="text-sm font-semibold text-gray-800 mb-6 bg-gray-50 p-3 rounded-lg">
              &quot;{gigTitle}&quot;
            </p>
            <p className="text-sm text-red-600 mb-6">
              ⚠️ هذا الإجراء لا يمكن التراجع عنه
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-center">
              <button
                onClick={onClose}
                disabled={isDeleting}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 bg-white rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                إلغاء
              </button>
              <button
                onClick={onConfirm}
                disabled={isDeleting}
                className="px-6 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center gap-2"
              >
                {isDeleting ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    جاري الحذف...
                  </>
                ) : (
                  <>
                    <FaTrash />
                    حذف الخدمة
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function GigCards() {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    gigId: null,
    gigTitle: "",
    isDeleting: false,
  });

  // Toast notification state
  const [toast, setToast] = useState({
    isVisible: false,
    message: "",
    type: "success", // 'success', 'error', 'info'
  });

  // Function to show toast notification
  const showToast = (message, type = "success") => {
    setToast({
      isVisible: true,
      message,
      type,
    });
  };

  // Function to hide toast
  const hideToast = () => {
    setToast((prev) => ({ ...prev, isVisible: false }));
  };

  useEffect(() => {
    const getUserGigs = async () => {
      try {
        setLoading(true);
        const {
          data: { gigs: gigsData },
        } = await axios.get(GET_USER_GIGS_ROUTE, {
          withCredentials: true,
        });
        setGigs(gigsData);
      } catch (err) {
        console.log(err);
        showToast("حدث خطأ أثناء تحميل الخدمات", "error");
      } finally {
        setLoading(false);
      }
    };
    getUserGigs();
  }, []);

  // Function to get status color and text
  const getStatusInfo = (status) => {
    switch (status) {
      case "PENDING":
        return { text: "قيد المراجعة", color: "bg-yellow-500" };
      case "ACCEPTED":
        return { text: "مقبول", color: "bg-green-500" };
      case "REFUSED":
        return { text: "مرفوض", color: "bg-red-500" };
      case "DRAFT":
        return { text: "مسودة", color: "bg-gray-500" };
      default:
        return { text: status, color: "bg-blue-500" };
    }
  };

  // Function to get the full image URL
  const getImageUrl = (imageName) => {
    const BASE_IMAGE_URL =
      process.env.NEXT_PUBLIC_IMAGE_BASE_URL ||
      "http://localhost:5000/uploads/";
    return BASE_IMAGE_URL + imageName;
  };

  // Handle delete gig
  const handleDeleteGig = async (gigId) => {
    try {
      setDeleteModal((prev) => ({ ...prev, isDeleting: true }));

      // Make API call to delete the gig
      const response = await axios.delete(`${GIG_ROUTES}/${gigId}`, {
        withCredentials: true,
      });

      // Remove the gig from local state
      setGigs((prevGigs) => prevGigs.filter((gig) => gig.id !== gigId));

      // Close modal
      setDeleteModal({
        isOpen: false,
        gigId: null,
        gigTitle: "",
        isDeleting: false,
      });

      // Show success notification
      showToast("تم حذف الخدمة بنجاح ", "success");
    } catch (error) {
      console.error("Error deleting gig:", error);
      setDeleteModal((prev) => ({ ...prev, isDeleting: false }));

      // Determine error message
      let errorMessage = "حدث خطأ أثناء حذف الخدمة";

      if (error.response) {
        // Server responded with error status
        if (error.response.status === 404) {
          errorMessage = "الخدمة غير موجودة";
        } else if (error.response.status === 403) {
          errorMessage = "ليس لديك صلاحية لحذف هذه الخدمة";
        } else if (error.response.status === 400) {
          errorMessage =
            error.response.data ||
            "لا يمكن حذف الخدمة التي تحتوي على طلبات نشطة";
        } else if (error.response.status >= 500) {
          errorMessage = "خطأ في الخادم، حاول مرة أخرى";
        }
      } else if (error.request) {
        // Network error
        errorMessage = "خطأ في الاتصال، تحقق من الإنترنت";
      }

      // Show error notification
      showToast(`❌ ${errorMessage}`, "error");
    }
  };

  // Open delete confirmation modal
  const openDeleteModal = (gig) => {
    setDeleteModal({
      isOpen: true,
      gigId: gig.id,
      gigTitle: gig.title,
      isDeleting: false,
    });
  };

  // Close delete modal
  const closeDeleteModal = () => {
    if (!deleteModal.isDeleting) {
      setDeleteModal({
        isOpen: false,
        gigId: null,
        gigTitle: "",
        isDeleting: false,
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] my-10 mt-16 px-4 md:px-8 lg:px-16">
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
            جميع خدماتك
          </h3>
          <Link
            href="/seller/gigs/new-gig"
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg transition duration-300"
          >
            + إضافة خدمة جديدة
          </Link>
        </div>
        <Spinner />
      </div>
    );
  }

  return (
    <>
      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />

      <div className="min-h-[80vh] my-10 mt-16 px-4 md:px-8 lg:px-16">
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
            جميع خدماتك
          </h3>
          <Link
            href="/seller/gigs/new-gig"
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg transition duration-300"
          >
            + إضافة خدمة جديدة
          </Link>
        </div>

        {gigs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mb-4"></div>
            <h4 className="text-xl font-medium text-gray-600">
              لا توجد خدمات بعد
            </h4>
            <p className="text-gray-500 mt-2 mb-6">
              ابدأ بإنشاء خدمتك الأولى الآن
            </p>
            <Link
              href="/seller/gigs/new-gig"
              className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-lg transition duration-300"
            >
              إنشاء خدمة
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {gigs.map((gig) => {
              const statusInfo = getStatusInfo(gig.status);

              return (
                <div
                  key={gig.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                >
                  {/* Gig Image */}
                  <div className="relative">
                    {gig.images && gig.images.length > 0 ? (
                      <div className="h-48 overflow-hidden">
                        <img
                          src={getImageUrl(gig.images[0])}
                          alt={gig.title}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          onError={(e) => {
                            e.target.src = `https://picsum.photos/seed/${gig.id}/400/300`;
                          }}
                        />
                      </div>
                    ) : (
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 flex items-center justify-center">
                        <span className="text-gray-500">لا توجد صورة</span>
                      </div>
                    )}

                    {/* Status Badge */}
                    <div
                      className={`absolute top-4 left-4 ${statusInfo.color} text-white py-1 px-3 rounded-full text-xs font-semibold`}
                    >
                      {statusInfo.text}
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => openDeleteModal(gig)}
                      className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl"
                      title="حذف الخدمة"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>

                  {/* Gig Info */}
                  <div className="p-5">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {gig.title}
                      </h3>
                      <span className="bg-indigo-100 text-indigo-800 text-sm font-medium py-1 px-2 rounded">
                        {gig.price} ر.س
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {gig.shortDesc || gig.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {gig.locations && gig.locations.length > 0 && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {gig.locations[0]}
                        </span>
                      )}
                      <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                        {gig.category}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                      <div className="flex items-center text-gray-600 text-sm">
                        <FaClock className="ml-1" />
                        <span>{gig.deliveryTime} يوم</span>
                      </div>

                      <Link
                        href={`/seller/gigs/${gig.id}`}
                        className="flex items-center text-indigo-600 hover:text-indigo-800 transition-colors duration-300"
                      >
                        <FaEdit className="ml-1" />
                        تعديل
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        <DeleteModal
          isOpen={deleteModal.isOpen}
          onClose={closeDeleteModal}
          onConfirm={() => handleDeleteGig(deleteModal.gigId)}
          gigTitle={deleteModal.gigTitle}
          isDeleting={deleteModal.isDeleting}
        />
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}

export default GigCards;
