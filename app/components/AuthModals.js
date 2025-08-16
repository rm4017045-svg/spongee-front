"use client";
import { useStateProvider } from "../context/StateContext";
import AuthWrapper from "./AuthWrapper";
import ForgotPasswordModal from "./ForgotPasswordModal";
import EmailVerificationModal from "./EmailVerificationModal";

function AuthModals() {
  const [{ 
    showLoginModal, 
    showSignupModal, 
    showForgotPasswordModal,
    showEmailVerificationModal 
  }] = useStateProvider();

  return (
    <>
      {/* Login Modal */}
      {showLoginModal && <AuthWrapper type="login" />}
      
      {/* Signup Modal */}
      {showSignupModal && <AuthWrapper type="signup" />}
      
      {/* Forgot Password Modal */}
      {showForgotPasswordModal && <ForgotPasswordModal />}
      
      {/* Email Verification Modal */}
      {showEmailVerificationModal && <EmailVerificationModal />}
    </>
  );
}

export default AuthModals;