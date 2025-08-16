"use client";
import React, { useState, useEffect } from "react";
import { FiX, FiMail, FiRefreshCw } from "react-icons/fi";
import { useStateProvider } from "../context/StateContext";
import { reducerCases } from "../context/constants";
import axios from "axios";
import { VERIFY_EMAIL_ROUTE, RESEND_VERIFICATION_CODE_ROUTE } from "../utils/constants";
import { useCookies } from "react-cookie";
import { useRouter } from "next/navigation";

function EmailVerificationModal() {
  const [{ showEmailVerificationModal, pendingUserEmail }, dispatch] = useStateProvider();
  const [cookies, setCookies] = useCookies();
  const router = useRouter();
  
  const [verificationCode, setVerificationCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [initialCodeSent, setInitialCodeSent] = useState(false);

  // Arabic text mapping
  const ARABIC_TEXT = {
    title: "تأكيد البريد الإلكتروني",
    subtitle: "لقد أرسلنا رمز التحقق إلى بريدك الإلكتروني",
    subtitleSending: "جاري إرسال رمز التحقق إلى بريدك الإلكتروني",
    codePlaceholder: "أدخل رمز التحقق",
    verify: "تأكيد",
    resend: "إعادة إرسال الرمز",
    resending: "جاري الإرسال...",
    verifying: "جاري التحقق...",
    close: "إغلاق",
    codeRequired: "رمز التحقق مطلوب",
    invalidCode: "رمز التحقق يجب أن يحتوي على 6 أرقام",
    checkEmail: "تحقق من بريدك الإلكتروني",
    resendIn: "يمكنك إعادة الإرسال خلال",
    seconds: "ثانية",
    resendSuccess: "تم إرسال رمز جديد بنجاح",
    verificationSuccess: "تم تأكيد البريد الإلكتروني بنجاح",
    sendingCode: "جاري إرسال رمز التحقق...",
    codeSent: "تم إرسال رمز التحقق بنجاح",
  };

  // Send initial verification code when modal opens (for login attempts)
  useEffect(() => {
    const sendInitialCode = async () => {
      if (showEmailVerificationModal && pendingUserEmail && !initialCodeSent) {
        try {
          setIsResending(true);
          setError("");
          setSuccess("");

          await axios.post(
            RESEND_VERIFICATION_CODE_ROUTE,
            { email: pendingUserEmail },
            { withCredentials: true }
          );

          setSuccess(ARABIC_TEXT.codeSent);
          setCountdown(60); // 60 seconds countdown
          setInitialCodeSent(true);
          
        } catch (err) {
          console.error("Initial verification code send error:", err);
          let errorMessage = "فشل إرسال رمز التحقق";
          
          if (err.response?.data?.error) {
            errorMessage = err.response.data.error;
          }
          
          setError(errorMessage);
        } finally {
          setIsResending(false);
        }
      }
    };

    sendInitialCode();
  }, [showEmailVerificationModal, pendingUserEmail, initialCodeSent]);

  // Reset state when modal closes
  useEffect(() => {
    if (!showEmailVerificationModal) {
      setInitialCodeSent(false);
      setVerificationCode("");
      setError("");
      setSuccess("");
      setCountdown(0);
    }
  }, [showEmailVerificationModal]);

  // Countdown timer for resend button
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const validateCode = () => {
    if (!verificationCode.trim()) {
      setError(ARABIC_TEXT.codeRequired);
      return false;
    }
    if (!/^\d{6}$/.test(verificationCode.trim())) {
      setError(ARABIC_TEXT.invalidCode);
      return false;
    }
    return true;
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!validateCode()) return;

    try {
      setIsLoading(true);
      setError("");
      setSuccess("");

      const { data } = await axios.post(
        VERIFY_EMAIL_ROUTE,
        {
          email: pendingUserEmail,
          code: verificationCode.trim(),
        },
        { withCredentials: true }
      );

      // Set JWT cookie
      setCookies("jwt", data.jwt, {
        path: "/",
        maxAge: 3 * 24 * 60 * 60,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });

      // Update user info in state
      if (data.user) {
        dispatch({ type: reducerCases.SET_USER, userInfo: data.user });
      }

      setSuccess(ARABIC_TEXT.verificationSuccess);
      
      // Close modal and redirect after a short delay
      setTimeout(() => {
        dispatch({ type: reducerCases.CLOSE_EMAIL_VERIFICATION_MODAL });
        router.push("/");
      }, 1500);

    } catch (err) {
      console.error("Email verification error:", err);
      let errorMessage = "فشل التحقق من البريد الإلكتروني";
      
      if (err.response?.data?.error) {
        const backendError = err.response.data.error;
        if (backendError.includes("Invalid verification code")) {
          errorMessage = "رمز التحقق غير صحيح";
        } else if (backendError.includes("expired")) {
          errorMessage = "انتهت صلاحية رمز التحقق";
        } else if (backendError.includes("already verified")) {
          errorMessage = "تم تأكيد البريد الإلكتروني مسبقاً";
        } else {
          errorMessage = backendError;
        }
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      setIsResending(true);
      setError("");
      setSuccess("");

      const { data } = await axios.post(
        RESEND_VERIFICATION_CODE_ROUTE,
        { email: pendingUserEmail },
        { withCredentials: true }
      );

      setSuccess(ARABIC_TEXT.resendSuccess);
      setCountdown(60); // 60 seconds countdown
      setVerificationCode(""); // Clear current code
      
    } catch (err) {
      console.error("Resend verification error:", err);
      let errorMessage = "فشل إعادة إرسال الرمز";
      
      if (err.response?.data?.error) {
        errorMessage = err.response.data.error;
      }
      
      setError(errorMessage);
    } finally {
      setIsResending(false);
    }
  };

  const closeModal = () => {
    dispatch({ type: reducerCases.CLOSE_EMAIL_VERIFICATION_MODAL });
  };

  const handleCodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
    if (value.length <= 6) {
      setVerificationCode(value);
      if (error) setError(""); // Clear error when user types
    }
  };

  if (!showEmailVerificationModal) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center" dir="rtl">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black opacity-50 backdrop-blur-sm" onClick={closeModal} />

      {/* Modal */}
      <div className="relative z-[101] bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-xl font-bold text-gray-800">{ARABIC_TEXT.title}</h3>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 to-purple-500" />
          <button
            onClick={closeModal}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label={ARABIC_TEXT.close}
          >
            <FiX size={24} />
          </button>
        </div>

        <div className="p-6">
          {/* Icon and subtitle */}
          <div className="text-center mb-6">
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <FiMail className="text-blue-600 text-2xl" />
            </div>
            <p className="text-gray-600 text-sm">
              {isResending && !initialCodeSent ? ARABIC_TEXT.subtitleSending : ARABIC_TEXT.subtitle}
            </p>
            {pendingUserEmail && (
              <p className="text-blue-600 font-medium mt-2">
                {pendingUserEmail}
              </p>
            )}
          </div>

          {/* Loading indicator for initial code sending */}
          {isResending && !initialCodeSent && (
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4 rounded">
              <div className="flex items-center justify-center">
                <svg className="animate-spin -mr-1 ml-2 h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-blue-700 text-sm">{ARABIC_TEXT.sendingCode}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4 rounded">
              <p className="text-green-700 text-sm text-center">{success}</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4 rounded">
              <p className="text-red-700 text-sm text-center">{error}</p>
            </div>
          )}

          {/* Form - Only show when not sending initial code */}
          {(!isResending || initialCodeSent) && (
            <form onSubmit={handleVerify}>
              <div className="space-y-4">
                {/* Verification Code Input */}
                <div>
                  <input
                    type="text"
                    placeholder={ARABIC_TEXT.codePlaceholder}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 focus:outline-none transition-all text-center text-lg font-mono letter-spacing-wide"
                    value={verificationCode}
                    onChange={handleCodeChange}
                    disabled={isLoading}
                    maxLength={6}
                    pattern="\d{6}"
                    inputMode="numeric"
                  />
                  <p className="text-xs text-gray-500 mt-1 text-center">
                    {ARABIC_TEXT.checkEmail}
                  </p>
                </div>

                {/* Verify Button */}
                <button
                  type="submit"
                  className={`w-full py-3 px-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-lg shadow-md transition-all
                    hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                    ${isLoading ? "opacity-80 cursor-wait" : ""}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin -mr-1 ml-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {ARABIC_TEXT.verifying}
                    </div>
                  ) : (
                    ARABIC_TEXT.verify
                  )}
                </button>

                {/* Resend Code Button */}
                <div className="text-center">
                  {countdown > 0 ? (
                    <p className="text-gray-500 text-sm">
                      {ARABIC_TEXT.resendIn} {countdown} {ARABIC_TEXT.seconds}
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendCode}
                      disabled={isResending}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isResending ? (
                        <>
                          <FiRefreshCw className="animate-spin" />
                          {ARABIC_TEXT.resending}
                        </>
                      ) : (
                        <>
                          <FiRefreshCw />
                          {ARABIC_TEXT.resend}
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmailVerificationModal;