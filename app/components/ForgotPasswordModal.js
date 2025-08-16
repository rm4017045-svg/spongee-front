"use client";
import { useState } from "react";
import { FiX, FiMail, FiArrowLeft } from "react-icons/fi";
import { useStateProvider } from "../context/StateContext";
import { reducerCases } from "../context/constants";
import axios from "axios";
import { FORGOT_PASSWORD_ROUTE } from "../utils/constants";

function ForgotPasswordModal() {
  const [{ showForgotPasswordModal }, dispatch] = useStateProvider();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");

  const ENGLISH_TEXT = {
    title: "Reset Password",
    subtitle: "Enter your email address and we'll send you a password reset link",
    emailPlaceholder: "Email Address",
    sendLink: "Send Reset Link",
    backToLogin: "Back to Login",
    emailSentTitle: "Email Sent!",
    emailSentMessage: "We've sent a password reset link to your email address. Please check your inbox and spam folder.",
    emailSentNote: "If you don't receive the email within a few minutes, you can try again.",
    tryAgain: "Try Again",
    close: "Close",
    loading: "Sending...",
    emailRequired: "Email is required",
    invalidEmail: "Invalid email address",
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setEmailError("");

    // Validation
    if (!email.trim()) {
      setEmailError(ENGLISH_TEXT.emailRequired);
      return;
    }

    if (!validateEmail(email)) {
      setEmailError(ENGLISH_TEXT.invalidEmail);
      return;
    }

    try {
      setIsLoading(true);
      
      await axios.post(FORGOT_PASSWORD_ROUTE, { email });
      setEmailSent(true);
    } catch (err) {
      console.error("Forgot password error:", err);
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.error || 
                          "An error occurred while sending the email. Please try again.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    dispatch({ type: reducerCases.CLOSE_AUTH_MODAL });
    // Reset state when closing
    setEmail("");
    setEmailSent(false);
    setError("");
    setEmailError("");
  };

  const backToLogin = () => {
    dispatch({
      type: reducerCases.TOGGLE_LOGIN_MODAL,
      showLoginModal: true,
    });
    dispatch({
      type: reducerCases.TOGGLE_FORGOT_PASSWORD_MODAL,
      showForgotPasswordModal: false,
    });
    // Reset state
    setEmail("");
    setEmailSent(false);
    setError("");
    setEmailError("");
  };

  const tryAgain = () => {
    setEmailSent(false);
    setError("");
    setEmailError("");
  };

  if (!showForgotPasswordModal) return null;

  return (
    <div
      className="fixed inset-0 z-[101] flex items-center justify-center"
      dir="ltr"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black opacity-50 backdrop-blur-sm"
        onClick={closeModal}
      />

      {/* Modal */}
      <div className="relative z-[101] bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-xl font-bold text-gray-800">
            {emailSent ? ENGLISH_TEXT.emailSentTitle : ENGLISH_TEXT.title}
          </h3>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#4419cd] to-[#6d28d9]" />
          
          <button
            onClick={closeModal}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label={ENGLISH_TEXT.close}
          >
            <FiX size={24} />
          </button>
        </div>

        <div className="p-6">
          {!emailSent ? (
            <>
              {/* Subtitle */}
              <p className="text-gray-600 text-sm mb-6 text-center leading-relaxed">
                {ENGLISH_TEXT.subtitle}
              </p>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4 rounded">
                  <p className="text-red-700 text-sm text-center">{error}</p>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 transform translate-y-[-5px] text-gray-400" />
                    <input
                      type="email"
                      placeholder={ENGLISH_TEXT.emailPlaceholder}
                      className={`w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:outline-none transition-all
                        ${
                          emailError
                            ? "border-red-500 focus:ring-red-200"
                            : "border-gray-300 focus:ring-blue-200 focus:border-[#4419cd]"
                        }`}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError("");
                      }}
                      disabled={isLoading}
                    />
                  </div>
                  {emailError && (
                    <p className="mt-1 text-red-500 text-xs">{emailError}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className={`w-full py-3 px-4 bg-gradient-to-r from-[#4419cd] to-[#6d28d9] text-white font-semibold rounded-lg shadow-md transition-all
                    hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4419cd] mb-4
                    ${isLoading ? "opacity-80 cursor-wait" : ""}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {ENGLISH_TEXT.loading}
                    </div>
                  ) : (
                    ENGLISH_TEXT.sendLink
                  )}
                </button>

                {/* Back to Login */}
                <button
                  type="button"
                  onClick={backToLogin}
                  className="w-full py-2 px-4 text-gray-600 hover:text-gray-800 transition-colors flex items-center justify-center"
                >
                  <FiArrowLeft className="mr-2" />
                  {ENGLISH_TEXT.backToLogin}
                </button>
              </form>
            </>
          ) : (
            <>
              {/* Success State */}
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                  <FiMail className="h-8 w-8 text-green-600" />
                </div>
                
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {ENGLISH_TEXT.emailSentMessage}
                </p>
                
                <div className="bg-blue-50 border-l-4 border-[#4419cd] p-4 mb-6 rounded text-left">
                  <p className="text-[#4419cd] text-sm">
                    {ENGLISH_TEXT.emailSentNote}
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={tryAgain}
                    className="w-full py-2 px-4 bg-gradient-to-r from-[#4419cd] to-[#6d28d9] text-white font-semibold rounded-lg hover:opacity-90 transition-all"
                  >
                    {ENGLISH_TEXT.tryAgain}
                  </button>
                  
                  <button
                    onClick={backToLogin}
                    className="w-full py-2 px-4 text-gray-600 hover:text-gray-800 transition-colors flex items-center justify-center"
                  >
                    <FiArrowLeft className="mr-2" />
                    {ENGLISH_TEXT.backToLogin}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordModal;