"use client";
import React, { useState } from "react";
import { FiMail, FiX, FiRefreshCw } from "react-icons/fi";
import { useStateProvider } from "../context/StateContext";
import { reducerCases } from "../context/constants";
import axios from "axios";
import { RESEND_VERIFICATION_CODE_ROUTE } from "../utils/constants";

function EmailVerificationBanner({ user }) {
  const [, dispatch] = useStateProvider();
  const [isResending, setIsResending] = useState(false);
  const [message, setMessage] = useState("");
  const [dismissed, setDismissed] = useState(false);

  // Don't show banner if user is verified or banner is dismissed
  if (!user || user.isEmailVerified || dismissed) {
    return null;
  }

  const handleVerifyClick = () => {
    dispatch({ 
      type: reducerCases.SET_PENDING_USER_EMAIL, 
      email: user.email 
    });
    dispatch({ 
      type: reducerCases.TOGGLE_EMAIL_VERIFICATION_MODAL, 
      showEmailVerificationModal: true 
    });
  };

  const handleResendCode = async () => {
    try {
      setIsResending(true);
      setMessage("");

      await axios.post(
        RESEND_VERIFICATION_CODE_ROUTE,
        { email: user.email },
        { withCredentials: true }
      );

      setMessage("Verification code sent successfully");
      
      // Show verification modal after resending
      setTimeout(() => {
        handleVerifyClick();
      }, 1000);
      
    } catch (err) {
      console.error("Resend verification error:", err);
      setMessage("Failed to send verification code");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center">
          <FiMail className="text-yellow-600 text-lg mr-3" />
          <div className="flex-1">
            <p className="text-sm text-yellow-800">
              <span className="font-medium">Please verify your email address</span>
              {message && (
                <span className="ml-2 text-green-700">• {message}</span>
              )}
            </p>
            <div className="mt-1 flex items-center gap-4">
              <button
                onClick={handleVerifyClick}
                className="text-sm text-yellow-800 underline hover:text-yellow-900 font-medium"
              >
                Enter verification code
              </button>
              <button
                onClick={handleResendCode}
                disabled={isResending}
                className="text-sm text-yellow-800 underline hover:text-yellow-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
              >
                {isResending ? (
                  <>
                    <FiRefreshCw className="animate-spin text-xs" />
                    Sending...
                  </>
                ) : (
                  "Resend code"
                )}
              </button>
            </div>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-yellow-600 hover:text-yellow-800 transition-colors"
          aria-label="Close"
        >
          <FiX size={18} />
        </button>
      </div>
    </div>
  );
}

export default EmailVerificationBanner;