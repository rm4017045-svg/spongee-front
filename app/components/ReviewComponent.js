import React, { useState, useEffect } from 'react';
import { Star, Send, X, Clock, CheckCircle } from 'lucide-react';
import axios from 'axios';

const ReviewComponent = ({ 
  gigId, 
  userInfo, 
  hasOrdered, 
  reviewInfo,
  onReviewAdded,
  HOST 
}) => {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewableOrders, setReviewableOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch reviewable orders when modal opens
  useEffect(() => {
    if (showReviewModal && gigId && userInfo) {
      fetchReviewableOrders();
    }
  }, [showReviewModal, gigId, userInfo]);

  const fetchReviewableOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/gigs/reviewable-orders/${gigId}`,
        { withCredentials: true }
      );
      
      setReviewableOrders(response.data.orders);
      
      // Auto-select the first order that doesn't have a review
      const unreviewed = response.data.orders.find(order => !order.hasReview);
      if (unreviewed) {
        setSelectedOrderId(unreviewed.id);
      }
    } catch (err) {
      console.error('Error fetching reviewable orders:', err);
      setError('حدث خطأ في تحميل الطلبات');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!selectedOrderId || !rating || !reviewText.trim()) {
      setError('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    if (reviewText.length < 10) {
      setError('يجب أن يحتوي التقييم على 10 أحرف على الأقل');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/gigs/add-review/${gigId}`,
        {
          rating,
          reviewText: reviewText.trim(),
          orderId: selectedOrderId
        },
        { withCredentials: true }
      );

      // Success
      setShowReviewModal(false);
      setRating(0);
      setReviewText('');
      setSelectedOrderId(null);
      
      // Notify parent component
      if (onReviewAdded) {
        onReviewAdded(response.data.newReview);
      }

      // Show success message (you can implement a toast system)
      alert('تم إضافة تقييمك بنجاح!');

    } catch (err) {
      console.error('Error submitting review:', err);
      const errorMessage = err.response?.data || 'حدث خطأ في إرسال التقييم';
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetModal = () => {
    setShowReviewModal(false);
    setRating(0);
    setReviewText('');
    setSelectedOrderId(null);
    setError('');
    setHoveredRating(0);
  };

  // Don't show if user hasn't ordered or can't review
  if (!hasOrdered || !reviewInfo?.canReview) {
    return null;
  }

  return (
    <>
      {/* Review Button */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-blue-900">قيّم تجربتك</h4>
            <p className="text-sm text-blue-700">
              لديك {reviewInfo.totalOrders - reviewInfo.reviewedOrders} طلب يمكن تقييمه
            </p>
          </div>
          <button
            onClick={() => setShowReviewModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <Star className="w-4 h-4" />
            إضافة تقييم
          </button>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">إضافة تقييم</h3>
                <button
                  onClick={resetModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-2 text-gray-600">جاري التحميل...</p>
                </div>
              ) : (
                <>
                  {/* Order Selection */}
                  {reviewableOrders.length > 1 && (
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        اختر الطلب للتقييم
                      </label>
                      <div className="space-y-2">
                        {reviewableOrders.map((order) => (
                          <div
                            key={order.id}
                            className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                              selectedOrderId === order.id
                                ? 'border-blue-500 bg-blue-50'
                                : order.hasReview
                                ? 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => {
                              if (!order.hasReview) {
                                setSelectedOrderId(order.id);
                              }
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium">
                                    طلب #{order.id}
                                  </span>
                                  {order.hasReview && (
                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                  )}
                                </div>
                                <div className="text-xs text-gray-500 flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                                </div>
                              </div>
                              <div className="text-sm font-medium">
                                {order.gig.price} ر.س
                              </div>
                            </div>
                            {order.hasReview && (
                              <div className="mt-2 text-xs text-green-600">
                                تم تقييم هذا الطلب بالفعل
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Rating */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      التقييم *
                    </label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoveredRating(star)}
                          onMouseLeave={() => setHoveredRating(0)}
                          className="focus:outline-none transition-colors"
                        >
                          <Star
                            className={`w-8 h-8 ${
                              star <= (hoveredRating || rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    {rating > 0 && (
                      <p className="text-sm text-gray-600 mt-1">
                        {rating === 1 && 'سيء جداً'}
                        {rating === 2 && 'سيء'}
                        {rating === 3 && 'متوسط'}
                        {rating === 4 && 'جيد'}
                        {rating === 5 && 'ممتاز'}
                      </p>
                    )}
                  </div>

                  {/* Review Text */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      تعليقك *
                    </label>
                    <textarea
                      rows={4}
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                      placeholder="شاركنا تجربتك مع هذه الخدمة..."
                      maxLength={500}
                    />
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-xs text-gray-500">
                        {reviewText.length}/500 حرف
                      </p>
                      <p className="text-xs text-gray-500">
                        الحد الأدنى 10 أحرف
                      </p>
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={resetModal}
                      className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                      disabled={isSubmitting}
                    >
                      إلغاء
                    </button>
                    <button
                      onClick={handleSubmitReview}
                      disabled={!selectedOrderId || !rating || !reviewText.trim() || reviewText.length < 10 || isSubmitting}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          جاري الإرسال...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          إرسال التقييم
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ReviewComponent;