"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FiEye, FiEyeOff, FiLock, FiCheck, FiX } from "react-icons/fi";
import axios from "axios";
import { RESET_PASSWORD_ROUTE, VALIDATE_RESET_TOKEN_ROUTE } from "../utils/constants";

function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isValidating, setIsValidating] = useState(true);
  const [isValidToken, setIsValidToken] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({
    password: "",
    confirmPassword: "",
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const ARABIC_TEXT = {
    title: "إعادة تعيين كلمة المرور",
    subtitle: "أدخل كلمة المرور الجديدة لحسابك",
    newPassword: "كلمة المرور الجديدة",
    confirmPassword: "تأكيد كلمة المرور",
    resetPassword: "إعادة تعيين كلمة المرور",
    backToLogin: "العودة لتسجيل الدخول",
    loading: "جاري إعادة التعيين...",
    validating: "جاري التحقق...",
    showPassword: "إظهار كلمة المرور",
    hidePassword: "إخفاء كلمة المرور",
    passwordRequired: "كلمة المرور مطلوبة",
    confirmPasswordRequired: "تأكيد كلمة المرور مطلوب",
    weakPassword: "يجب أن تحتوي كلمة المرور على 6 أحرف على الأقل",
    passwordMismatch: "كلمات المرور غير متطابقة",
    invalidToken: "رابط إعادة التعيين غير صالح أو منتهي الصلاحية",
    successTitle: "تم تغيير كلمة المرور بنجاح!",
    successMessage: "يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة",
    goToLogin: "تسجيل الدخول",
    tokenExpired: "انتهت صلاحية الرابط. يرجى طلب رابط جديد.",
  };

  useEffect(() => {
    if (!token) {
      router.push("/");
      return;
    }

    validateToken();
  }, [token]);

  const validateToken = async () => {
    try {
      setIsValidating(true);
      const response = await axios.get(`${VALIDATE_RESET_TOKEN_ROUTE}/${token}`);
      
      if (response.data.valid) {
        setIsValidToken(true);
        setUserEmail(response.data.email);
      } else {
        setError(ARABIC_TEXT.invalidToken);
      }
    } catch (err) {
      console.error("Token validation error:", err);
      setError(
        err.response?.data?.message || 
        ARABIC_TEXT.tokenExpired
      );
    } finally {
      setIsValidating(false);
    }
  };

  const validateFields = () => {
    const errors = { password: "", confirmPassword: "" };
    let isValid = true;

    if (!password) {
      errors.password = ARABIC_TEXT.passwordRequired;
      isValid = false;
    } else if (password.length < 6) {
      errors.password = ARABIC_TEXT.weakPassword;
      isValid = false;
    }

    if (!confirmPassword) {
      errors.confirmPassword = ARABIC_TEXT.confirmPasswordRequired;
      isValid = false;
    } else if (password !== confirmPassword) {
      errors.confirmPassword = ARABIC_TEXT.passwordMismatch;
      isValid = false;
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateFields()) return;

    try {
      setIsLoading(true);
      setError("");

      await axios.post(RESET_PASSWORD_ROUTE, {
        token,
        newPassword: password,
      });

      setIsSuccess(true);
    } catch (err) {
      console.error("Reset password error:", err);
      const errorMessage = 
        err.response?.data?.message || 
        err.response?.data?.error || 
        "حدث خطأ أثناء إعادة تعيين كلمة المرور. يرجى المحاولة مرة أخرى.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    if (field === "password") {
      setPassword(value);
      if (fieldErrors.password) {
        setFieldErrors(prev => ({ ...prev, password: "" }));
      }
    } else if (field === "confirmPassword") {
      setConfirmPassword(value);
      if (fieldErrors.confirmPassword) {
        setFieldErrors(prev => ({ ...prev, confirmPassword: "" }));
      }
    }
  };

  const goToLogin = () => {
    router.push("/");
  };

  if (isValidating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center" dir="rtl">
        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
            <p className="text-gray-600">{ARABIC_TEXT.validating}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isValidToken && !isValidating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center" dir="rtl">
        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
              <FiX className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">رابط غير صالح</h2>
            {/* <p className="text-gray-600 mb-6">{error}</p> */}
            <button
              onClick={goToLogin}
              className="w-full py-3 px-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition-all"
            >
              {ARABIC_TEXT.backToLogin}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center" dir="rtl">
        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
              <FiCheck className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {ARABIC_TEXT.successTitle}
            </h2>
            <p className="text-gray-600 mb-6">
              {ARABIC_TEXT.successMessage}
            </p>
            <button
              onClick={goToLogin}
              className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:opacity-90 transition-all"
            >
              {ARABIC_TEXT.goToLogin}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b bg-gradient-to-r from-pink-500 to-purple-600 text-white">
          <div className="text-center">
            <FiLock className="mx-auto h-8 w-8 mb-2" />
            <h2 className="text-2xl font-bold">{ARABIC_TEXT.title}</h2>
            <p className="text-blue-100 text-sm mt-2">{userEmail}</p>
          </div>
        </div>

        <div className="p-6">
          <p className="text-gray-600 text-sm mb-6 text-center">
            {ARABIC_TEXT.subtitle}
          </p>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
              <p className="text-red-700 text-sm text-center">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* New Password Field */}
              <div>
                <div className="relative">
                  <FiLock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder={ARABIC_TEXT.newPassword}
                    className={`w-full p-3 pr-10 pl-10 border rounded-lg focus:ring-2 focus:outline-none transition-all
                      ${
                        fieldErrors.password
                          ? "border-red-500 focus:ring-red-200"
                          : "border-gray-300 focus:ring-blue-200 focus:border-blue-500"
                      }`}
                    value={password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 left-3 flex items-center text-gray-500"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? ARABIC_TEXT.hidePassword
                        : ARABIC_TEXT.showPassword
                    }
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1 text-red-500 text-xs">{fieldErrors.password}</p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <div className="relative">
                  <FiLock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder={ARABIC_TEXT.confirmPassword}
                    className={`w-full p-3 pr-10 pl-10 border rounded-lg focus:ring-2 focus:outline-none transition-all
                      ${
                        fieldErrors.confirmPassword
                          ? "border-red-500 focus:ring-red-200"
                          : "border-gray-300 focus:ring-blue-200 focus:border-blue-500"
                      }`}
                    value={confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 left-3 flex items-center text-gray-500"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword
                        ? ARABIC_TEXT.hidePassword
                        : ARABIC_TEXT.showPassword
                    }
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {fieldErrors.confirmPassword && (
                  <p className="mt-1 text-red-500 text-xs">{fieldErrors.confirmPassword}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full py-3 px-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-lg shadow-md transition-all
                  hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mt-6
                  ${isLoading ? "opacity-80 cursor-wait" : ""}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <svg
                      className="animate-spin -mr-1 ml-2 h-5 w-5 text-white"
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
                    {ARABIC_TEXT.loading}
                  </div>
                ) : (
                  ARABIC_TEXT.resetPassword
                )}
              </button>

              {/* Back to Login */}
              <button
                type="button"
                onClick={goToLogin}
                className="w-full py-2 px-4 text-gray-600 hover:text-gray-800 transition-colors text-center"
              >
                {ARABIC_TEXT.backToLogin}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;