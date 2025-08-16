"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Star,
  Calendar,
  Clock,
  MapPin,
  Check,
  ArrowLeft,
  Heart,
  Share,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import axios from "axios";
import {
  ADD_REVIEW,
  CHECK_USER_ORDERED_GIG_ROUTE,
  GET_GIG_DATA,
  HOST,
} from "../../utils/constants";
import { useStateProvider } from "../../context/StateContext";
import { reducerCases } from "../../context/constants";
import Spinner from "@/app/components/ui/Spinner";
import ImageGalleryPopup from "@/app/components/ui/ImageGalleryPopup";
import { FaCheck, FaExclamationCircle, FaTimes } from "react-icons/fa";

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
    success: <FaCheck className="text-white ml-2" />,
    error: <FaExclamationCircle className="text-white ml-2" />,
    info: <FaExclamationCircle className="text-white ml-2" />,
  };

  return (
    <div className="fixed top-4 right-4 z-[9999] animate-slide-in">
      <div
        className={`${toastStyles[type]} border-l-4 rounded-lg shadow-lg p-4 max-w-sm w-full`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex-shrink-0 mr-3">{iconMap[type]}</div>
            <div className="text-white font-semibold text-sm">{message}</div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors ml-3"
          >
            <FaTimes size={14} className="mr-3" />
          </button>
        </div>
      </div>
    </div>
  );
};



function AirbnbGigPage() {
  const router = useRouter();
  const { id: gigId } = useParams();
  const [{ gigData, userInfo, reviewInfo }, dispatch] = useStateProvider();
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [notes, setNotes] = useState("");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [toast, setToast] = useState({
    isVisible: false,
    message: "",
    type: "success",
  });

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

  const openGallery = (index = 0) => {
    setSelectedImageIndex(index);
    setShowAllPhotos(true);
  };

  // Clear gig data on mount
  useEffect(() => {
    dispatch({ type: reducerCases.SET_GIG_DATA, gigData: undefined });
  }, [dispatch]);

  // Fetch gig data
  useEffect(() => {
    const fetchGigData = async () => {
      try {
        setLoading(true);
        const {
          data: { gig },
        } = await axios.get(`${GET_GIG_DATA}/${gigId}`, {
          withCredentials: true,
        });

        const isOwner = userInfo && gig.createdBy.id === userInfo.id;
        const isAccepted = gig.status === "ACCEPTED";

        if (!isAccepted && !isOwner) {
          setAccessDenied(true);
          setLoading(false);
          return;
        }

        dispatch({ type: reducerCases.SET_GIG_DATA, gigData: gig });
        setAccessDenied(false);
      } catch (err) {
        console.log(err);
        setAccessDenied(true);
      } finally {
        setLoading(false);
      }
    };

    if (gigId) fetchGigData();
  }, [gigId, dispatch, userInfo]);

  // Fetch review info
  useEffect(() => {
    const fetchReviewInfo = async () => {
      if (!gigData || accessDenied || !userInfo) return;

      try {
        const {
          data: { hasUserOrderedGig, reviewInfo },
        } = await axios.get(`${CHECK_USER_ORDERED_GIG_ROUTE}/${gigId}`, {
          withCredentials: true,
        });

        console.log("Review info fetched:", { hasUserOrderedGig, reviewInfo });

        dispatch({
          type: reducerCases.SET_REVIEW_INFO,
          reviewInfo: reviewInfo,
        });
      } catch (err) {
        console.log("Error fetching review info:", err);
        // Set default review info if fetch fails
        dispatch({
          type: reducerCases.SET_REVIEW_INFO,
          reviewInfo: { canReview: false, totalOrders: 0, reviewedOrders: 0 },
        });
      }
    };

    fetchReviewInfo();
  }, [dispatch, gigId, userInfo, gigData, accessDenied]);

  const handleBookNow = () => {
    if (!selectedDate) {
      showToast("يرجى اختيار التاريخ المطلوب","error");
      return;
    }

    const isDateUnavailable = gigData.notAvailableDates?.some((date) => {
      const unavailableDate = new Date(date);
      const selected = new Date(selectedDate);
      return unavailableDate.toDateString() === selected.toDateString();
    });

    if (isDateUnavailable) {
      showToast("التاريخ المختار غير متاح. يرجى اختيار تاريخ آخر.","error");
      return;
    }

    const params = new URLSearchParams({
      gigId: gigId,
      date: selectedDate,
      notes: notes || "",
    });

    router.push(`/checkout?${params.toString()}`);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      showToast("يرجى اختيار تقييم بين 1 و 5","info");
      return;
    }
    if (!reviewText.trim()) {
      showToast("يرجى كتابة نص التقييم","info");
      return;
    }
    try {
      const {
        data: { newReview },
      } = await axios.post(
        `${ADD_REVIEW}/${gigId}`,
        { rating, reviewText },
        { withCredentials: true }
      );

      // Add the review to the gig data
      dispatch({
        type: reducerCases.ADD_REVIEW,
        newReview: newReview,
      });

      setRating(0);
      setReviewText("");

      // Refetch review info to update canReview status
      try {
        const {
          data: { reviewInfo },
        } = await axios.get(`${CHECK_USER_ORDERED_GIG_ROUTE}/${gigId}`, {
          withCredentials: true,
        });
        dispatch({
          type: reducerCases.SET_REVIEW_INFO,
          reviewInfo: reviewInfo,
        });
      } catch (refetchErr) {
        console.log("Error refetching review info:", refetchErr);
        // Even if refetch fails, we can manually update the review info
        dispatch({
          type: reducerCases.SET_REVIEW_INFO,
          reviewInfo: {
            ...reviewInfo,
            canReview: false,
          },
        });
      }

      showToast("تم إرسال التقييم بنجاح","success");
    } catch (err) {
      console.log(err);
      showToast("حدث خطأ أثناء إرسال التقييم","error");
    }
  };

  const getImageUrl = (imageName) => {
    return `${
      process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"
    }/uploads/${imageName}`;
  };

  if (loading) {
    return <Spinner />;
  }

  if (accessDenied) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <h2 className="text-xl font-bold mb-2">غير مسموح بالوصول</h2>
            <p className="mb-4">
              هذه الخدمة غير متاحة حالياً أو لا تملك الصلاحية لعرضها.
            </p>
            <div className="space-y-2 text-sm">
              <p>• قد تكون الخدمة في انتظار الموافقة</p>
              <p>• قد تكون الخدمة مرفوضة</p>
              <p>• قد تكون الخدمة محذوفة</p>
            </div>
          </div>
          <div className="flex gap-5 justify-center">
            <button
              onClick={() => router.back()}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
            >
              العودة للخلف
            </button>
            <button
              onClick={() => router.push("/")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
            >
              الصفحة الرئيسية
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!gigData) {
    return <Spinner />;
  }

  const isOwner = userInfo && gigData.createdBy.id === userInfo.id;
  const showStatusBanner = isOwner && gigData.status !== "ACCEPTED";

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-8">
      {showStatusBanner && (
        <div className="mb-6">
          <div
            className={`p-4 rounded-lg border ${
              gigData.status === "PENDING"
                ? "bg-yellow-50 border-yellow-200 text-yellow-800"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                {gigData.status === "PENDING" && (
                  <svg
                    className="h-5 w-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
                {gigData.status === "REFUSED" && (
                  <svg
                    className="h-5 w-5 text-red-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium">
                  {gigData.status === "PENDING" && "خدمتك في انتظار الموافقة"}
                  {gigData.status === "REFUSED" && "تم رفض خدمتك"}
                </h3>
                <p className="text-xs mt-1">
                  {gigData.status === "PENDING" &&
                    "خدمتك تحت المراجعة وستظهر للمستخدمين بعد الموافقة عليها"}
                  {gigData.status === "REFUSED" &&
                    "يمكنك تعديل الخدمة وإعادة إرسالها للمراجعة"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={20} />
          العودة
        </button>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
            <Share size={18} />
            مشاركة
          </button>
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`flex items-center gap-2 transition-colors ${
              isLiked ? "text-red-500" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
            حفظ
          </button>
        </div>
      </div>

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {gigData.title}
        </h1>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-current text-yellow-500" />
            <span className="font-medium">
              {gigData.averageRating || "0.0"}
            </span>
            <span className="text-gray-500">
              ({gigData.totalReviews || 0} تقييم)
            </span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{gigData.locations?.join(", ") || "غير محدد"}</span>
          </div>
        </div>
      </div>

      <div className="mb-8">
        {gigData.images && gigData.images.length > 0 ? (
          <div className="grid grid-cols-4 gap-2 h-96 rounded-xl overflow-hidden">
            <div className="col-span-2 relative">
              <img
                src={getImageUrl(gigData.images[0])}
                alt="Main image"
                className="w-full h-full object-cover cursor-pointer hover:brightness-90 transition-all"
                onClick={() => openGallery(0)}
              />
            </div>
            <div className="grid grid-rows-2 gap-2">
              <img
                src={getImageUrl(gigData.images[1] || gigData.images[0])}
                alt="Gallery image"
                className="w-full h-full object-cover cursor-pointer hover:brightness-90 transition-all"
                onClick={() => openGallery(1)}
              />
              <img
                src={getImageUrl(gigData.images[2] || gigData.images[0])}
                alt="Gallery image"
                className="w-full h-full object-cover cursor-pointer hover:brightness-90 transition-all"
                onClick={() => openGallery(2)}
              />
            </div>
            <div className="grid grid-rows-2 gap-2">
              <img
                src={getImageUrl(gigData.images[3] || gigData.images[0])}
                alt="Gallery image"
                className="w-full h-full object-cover cursor-pointer hover:brightness-90 transition-all"
                onClick={() => openGallery(3)}
              />
              <div className="relative">
                <img
                  src={getImageUrl(gigData.images[4] || gigData.images[0])}
                  alt="Gallery image"
                  className="w-full h-full object-cover cursor-pointer hover:brightness-90 transition-all"
                  onClick={() => openGallery(4)}
                />
                {gigData.images.length > 5 && (
                  <div
                    className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white font-medium cursor-pointer hover:bg-opacity-40 transition-all"
                    onClick={() => openGallery(0)}
                  >
                    <div className="text-center">
                      <svg
                        className="w-8 h-8 mx-auto mb-2"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 3h6v6H3V3zm8 0h6v6h-6V3zm8 0h6v6h-6V3zM3 11h6v6H3v-6zm8 0h6v6h-6v-6zm8 0h6v6h-6v-6zM3 19h6v6H3v-6zm8 0h6v6h-6v-6zm8 0h6v6h-6v-6z" />
                      </svg>
                      <div>عرض جميع الصور</div>
                      <div className="text-sm">({gigData.images.length})</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-96 bg-gray-200 rounded-xl flex items-center justify-center">
            <span className="text-gray-500">لا توجد صور متاحة</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
            <img
              src={
                gigData.createdBy.profileImage
                  ? HOST + "/" + gigData.createdBy.profileImage
                  : ""
              }
              alt={gigData.createdBy.fullName}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-lg">
                مقدم من {gigData.createdBy.fullName}
              </h3>
              <p className="text-gray-600">
                {gigData.createdBy.description || "مقدم خدمات"}
              </p>
            </div>
          </div>

          <div className="space-y-4 pb-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold">مميزات الخدمة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gigData.features?.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>{feature}</span>
                </div>
              ))}
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-500" />
                <span>التسليم خلال {gigData.deliveryTime} يوم</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-purple-500" />
                <span>{gigData.revisions} تعديل مجاني</span>
              </div>
            </div>
          </div>

          <div className="pb-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold mb-4">وصف الخدمة</h3>
            <p className="text-gray-700 leading-relaxed">
              {gigData.description}
            </p>
            {gigData.shortDesc && gigData.shortDesc !== gigData.description && (
              <p className="text-gray-600 mt-2 text-sm">{gigData.shortDesc}</p>
            )}
          </div>

          {gigData.developments && gigData.developments.length > 0 && (
            <div className="pb-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold mb-4">خدمات إضافية</h3>
              <div className="space-y-3">
                {gigData.developments.map((addon) => (
                  <div
                    key={addon.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                  >
                    <div>
                      <h4 className="font-medium">{addon.title}</h4>
                      <p className="text-sm text-gray-600">
                        {addon.description}
                      </p>
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">{addon.price} ر.س</div>
                      <div className="text-xs text-gray-500">
                        +{addon.deliveryTime} يوم
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {gigData.reviews && gigData.reviews.length > 0 && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <Star className="w-6 h-6 fill-current text-yellow-500" />
                <h3 className="text-lg font-semibold">
                  {gigData.averageRating || "0.0"}{" "}
                  <span className="text-gray-500">
                    ({gigData.totalReviews || 0} تقييم)
                  </span>
                </h3>
              </div>
              <div className="space-y-6">
                {gigData.reviews.map((review) => (
                  <div key={review.id} className="flex gap-4">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-sm font-medium">
                      {review.reviewer.username?.charAt(0) || "U"}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">
                          {review.reviewer.fullName || review.reviewer.username}
                        </span>
                        <span className="text-gray-500 text-sm">
                          {new Date(review.createdAt).toLocaleDateString(
                            "ar-EG"
                          )}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? "fill-current text-yellow-500"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-700">{review.reviewText}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {userInfo && !isOwner && reviewInfo && reviewInfo.canReview && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">أضف تقييمك</h3>
              <form onSubmit={handleSubmitReview}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    تقييمك
                  </label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`w-8 h-8 ${
                          star <= rating ? "text-yellow-500" : "text-gray-300"
                        }`}
                      >
                        <Star className="w-8 h-8" fill="currentColor" />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    نص التقييم
                  </label>
                  <textarea
                    rows={4}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="اكتب تقييمك هنا..."
                  />
                </div>
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  إرسال التقييم
                </button>
              </form>
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-8 lg:self-start">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl font-bold">{gigData.price} ر.س</span>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  التاريخ المطلوب *
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={selectedDate || ""}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
                {selectedDate &&
                  gigData.notAvailableDates?.some((date) => {
                    const unavailableDate = new Date(date);
                    const selected = new Date(selectedDate);
                    return (
                      unavailableDate.toDateString() === selected.toDateString()
                    );
                  }) && (
                    <p className="text-red-500 text-xs mt-1">
                      هذا التاريخ غير متاح. يرجى اختيار تاريخ آخر.
                    </p>
                  )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ملاحظات إضافية
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="اكتب أي متطلبات خاصة..."
                  maxLength={500}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {notes.length}/500 حرف
                </p>
              </div>
            </div>

            <button
              onClick={handleBookNow}
              disabled={!selectedDate}
              className={`w-full py-3 px-4 rounded-lg font-bold mb-4 transition-all transform ${
                selectedDate
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:from-purple-600 hover:to-pink-700 hover:scale-105"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              احجز الآن
            </button>

            <div className="text-center text-sm text-gray-500 mb-4">
              لن يتم خصم أي رسوم حتى الآن
            </div>

            <div className="space-y-2 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-sm">
                <span>{gigData.price} ر.س × 1 خدمة</span>
                <span>{gigData.price} ر.س</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>رسوم الخدمة</span>
                <span>0 ر.س</span>
              </div>
              <div className="flex justify-between font-medium pt-2 border-t border-gray-200">
                <span>المجموع</span>
                <span>{gigData.price} ر.س</span>
              </div>
            </div>
          </div>

          {gigData.locations && gigData.locations.length > 0 && (
            <div className="mt-6 bg-gray-50 rounded-xl p-4">
              <h4 className="font-medium mb-2">المناطق المتاحة</h4>
              <div className="flex flex-wrap gap-2">
                {gigData.locations.map((location, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white text-sm rounded-full border border-gray-200"
                  >
                    {location}
                  </span>
                ))}
              </div>
            </div>
          )}

          {gigData.notAvailableDates &&
            gigData.notAvailableDates.length > 0 && (
              <div className="mt-4 bg-red-50 rounded-xl p-4">
                <h4 className="font-medium mb-2 text-red-800">
                  التواريخ غير المتاحة
                </h4>
                <div className="space-y-1 text-sm text-red-700">
                  {gigData.notAvailableDates.map((date, index) => (
                    <div key={index}>
                      {new Date(date).toLocaleDateString("ar-EG")}
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>
      <ImageGalleryPopup
        images={gigData.images || []}
        isOpen={showAllPhotos}
        onClose={() => setShowAllPhotos(false)}
        initialIndex={selectedImageIndex}
        getImageUrl={getImageUrl}
      />
       <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </div>
  );
}

export default AirbnbGigPage;
