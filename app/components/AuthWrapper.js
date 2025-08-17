"use client";
import { useCookies } from "react-cookie";
import {
  LOGIN_ROUTE,
  SIGNUP_ROUTE,
  GOOGLE_LOGIN_ROUTE,
} from "../utils/constants";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FiEye, FiEyeOff, FiX } from "react-icons/fi";
import { useStateProvider } from "../context/StateContext";
import { useRouter } from "next/navigation";
import { reducerCases } from "../context/constants";

const loadGoogleScript = () => {
  return new Promise((resolve, reject) => {
    if (window.google) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

function AuthWrapper({ type }) {
  const [cookies, setCookies] = useCookies();
  const [{ showLoginModal, showSignupModal }, dispatch] = useStateProvider();
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const [values, setValues] = useState({ email: "", password: "" });
  const [isGoogleReady, setIsGoogleReady] = useState(false);

  // ENGLISH TEXT MAPPING
  const ENGLISH_TEXT = {
    loginTitle: "Sign in to your account",
    signupTitle: "Create a new account",
    googleLogin: "Sign in with Google",
    or: "or",
    emailPlaceholder: "Email address",
    passwordPlaceholder: "Password",
    continue: "Continue",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    createAccount: "Create account",
    login: "Sign in",
    loading: "Loading...",
    googleLoading: "Connecting to Google...",
    emailRequired: "Email is required",
    passwordRequired: "Password is required",
    invalidEmail: "Invalid email address",
    weakPassword: "Password must be at least 6 characters",
    close: "Close",
    showPassword: "Show password",
    hidePassword: "Hide password",
    forgotPassword: "Forgot password?",
    welcomeBack: "Welcome back! Please enter your credentials",
    joinUs: "Join us and start your journey",
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/getUserInfo`,
          {
            withCredentials: true,
          }
        );
        if (data.user) {
          dispatch({ type: reducerCases.SET_USER, userInfo: data.user });
        }
      } catch (err) {
        // Not logged in, do nothing or clear user
        dispatch({ type: reducerCases.SET_USER, userInfo: undefined });
      }
    };
    checkAuth();
  }, [dispatch]);

  useEffect(() => {
    let mounted = true;

    const initializeGoogle = async () => {
      try {
        await loadGoogleScript();

        if (!mounted) return;

        if (window.google && window.google.accounts) {
          const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

          if (!clientId) {
            console.error("Google Client ID not found");
            setError(
              "Error initializing Google sign-in. Please contact support."
            );
            return;
          }

          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: handleGoogleCallback,
            auto_select: false,
            cancel_on_tap_outside: false,
            ux_mode: "popup",
          });

          setIsGoogleReady(true);
        }
      } catch (error) {
        console.error("Google OAuth initialization failed:", error);
        if (mounted) {
          setError("Failed to load Google service. Please refresh the page.");
        }
      }
    };

    initializeGoogle();

    return () => {
      mounted = false;
    };
  }, []);

  const validateFields = () => {
    const errors = { email: "", password: "" };
    let isValid = true;

    if (!values.email.trim()) {
      errors.email = ENGLISH_TEXT.emailRequired;
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = ENGLISH_TEXT.invalidEmail;
      isValid = false;
    }

    if (!values.password) {
      errors.password = ENGLISH_TEXT.passwordRequired;
      isValid = false;
    } else if (type === "signup" && values.password.length < 6) {
      errors.password = ENGLISH_TEXT.weakPassword;
      isValid = false;
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleGoogleCallback = async (response) => {
    try {
      setIsGoogleLoading(true);
      setError("");
      setFieldErrors({ email: "", password: "" });

      if (!response.credential) {
        throw new Error("No credential received from Google");
      }

      const { data } = await axios.post(
        GOOGLE_LOGIN_ROUTE,
        { token: response.credential },
        { withCredentials: true, timeout: 10000 }
      );

      // ADD THIS: Set JWT token in cookies if returned
      if (data.jwt) {
        setCookies("jwt", data.jwt, {
          path: "/",
          maxAge: 3 * 24 * 60 * 60,
          sameSite: "none",
          secure: true,
        });
      }

      dispatch({ type: reducerCases.CLOSE_AUTH_MODAL });

      if (data.user) {
        dispatch({ type: reducerCases.SET_USER, userInfo: data.user });
      }

      router.push("/");
    } catch (error) {
      console.error("Google login failed:", error);
      const errorMessage =
        error.response?.data?.error ||
        error.message ||
        "Google sign-in failed. Please try again.";
      setError(errorMessage);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    try {
      setError("");
      setFieldErrors({ email: "", password: "" });

      if (!isGoogleReady) {
        setError("Google service is loading. Please wait a moment.");
        return;
      }

      if (!window.google?.accounts) {
        setError("Google service is not available. Please refresh the page.");
        return;
      }

      const tempContainer = document.createElement("div");
      tempContainer.style.cssText =
        "position:absolute; top:-9999px; left:-9999px; visibility:hidden;";
      document.body.appendChild(tempContainer);

      window.google.accounts.id.renderButton(tempContainer, {
        theme: "outline",
        size: "large",
        width: 250,
      });

      setTimeout(() => {
        const googleButton = tempContainer.querySelector('[role="button"]');
        if (googleButton) {
          googleButton.click();
          setTimeout(() => document.body.removeChild(tempContainer), 1000);
        } else {
          document.body.removeChild(tempContainer);
          setError(
            "Google service is currently unavailable. Please try later."
          );
        }
      }, 100);
    } catch (error) {
      console.error("Error triggering Google login:", error);
      setError("Failed to start Google sign-in. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });

    // Clear field error when user types
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateFields()) return;

    try {
      setIsLoading(true);
      setError("");

      const { data } = await axios.post(
        type === "login" ? LOGIN_ROUTE : SIGNUP_ROUTE,
        { email: values.email, password: values.password },
        { withCredentials: true }
      );

      // Handle signup with email verification
      if (type === "signup" && data.requiresVerification) {
        // Close current modal
        dispatch({ type: reducerCases.CLOSE_AUTH_MODAL });

        // Set pending user email and show verification modal
        dispatch({
          type: reducerCases.SET_PENDING_USER_EMAIL,
          email: values.email,
        });
        dispatch({
          type: reducerCases.TOGGLE_EMAIL_VERIFICATION_MODAL,
          showEmailVerificationModal: true,
        });

        return; // Don't proceed with login flow
      }

      // Handle normal login or verified signup
      if (data.jwt) {
        setCookies("jwt", data.jwt, {
          path: "/",
          maxAge: 3 * 24 * 60 * 60,
          sameSite: "none",
          secure: true,
        });
      }

      dispatch({ type: reducerCases.CLOSE_AUTH_MODAL });

      if (data.user) {
        dispatch({ type: reducerCases.SET_USER, userInfo: data.user });
      }

      router.push("/");
    } catch (err) {
      console.error("Authentication error:", err);
      let errorMessage = "Authentication failed. Please try again.";

      if (err.response) {
        errorMessage =
          err.response.data?.error ||
          err.response.data?.message ||
          errorMessage;

        // Handle specific error cases
        if (err.response.status === 401) {
          errorMessage = "Invalid email or password";
        } else if (err.response.status === 409) {
          errorMessage = "This email is already registered";
        } else if (
          err.response.data?.error === "Please verify your email first"
        ) {
          errorMessage = "Please verify your email first";
          // Show verification modal for unverified users trying to login
          dispatch({ type: reducerCases.CLOSE_AUTH_MODAL });
          dispatch({
            type: reducerCases.SET_PENDING_USER_EMAIL,
            email: values.email,
          });
          dispatch({
            type: reducerCases.TOGGLE_EMAIL_VERIFICATION_MODAL,
            showEmailVerificationModal: true,
          });
          return;
        }
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    dispatch({ type: reducerCases.CLOSE_AUTH_MODAL });
  };

  const handleForgotPassword = () => {
    dispatch({
      type: reducerCases.TOGGLE_FORGOT_PASSWORD_MODAL,
      showForgotPasswordModal: true,
    });
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black opacity-50 backdrop-blur-sm"
        onClick={closeModal}
      />

      {/* Modal */}
      <div className="relative z-[102] bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-xl font-bold text-gray-800">
            {type === "login"
              ? ENGLISH_TEXT.loginTitle
              : ENGLISH_TEXT.signupTitle}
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
        <p className="mt-4 text-center text-gray-800">
          {type === "login" ? ENGLISH_TEXT.welcomeBack : ENGLISH_TEXT.joinUs}
        </p>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mx-4 mt-4 rounded">
            <p className="text-red-700 text-sm text-center">
              {error === "Please login with Google"
                ? "Please sign in with Google"
                : error}
            </p>
          </div>
        )}

        <div className="p-6">
          {/* Google Button */}
          <button
            className={`flex items-center justify-center w-full py-3 px-4 border rounded-lg font-medium transition-all
              ${
                isGoogleReady
                  ? "hover:bg-gray-50 text-gray-700"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }
              ${isGoogleLoading ? "opacity-70 cursor-wait" : ""}`}
            onClick={handleGoogleLogin}
            disabled={!isGoogleReady || isGoogleLoading}
          >
            <FcGoogle className="text-xl mr-2" />
            {isGoogleLoading
              ? ENGLISH_TEXT.googleLoading
              : ENGLISH_TEXT.googleLogin}
          </button>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm text-gray-500">
                {ENGLISH_TEXT.or}
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* Email Field */}
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder={ENGLISH_TEXT.emailPlaceholder}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:outline-none transition-all
                    ${
                      fieldErrors.email
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-300 focus:ring-[#4419cd]/20 focus:border-[#4419cd]"
                    }`}
                  onChange={handleChange}
                  value={values.email}
                  disabled={isLoading}
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-red-500 text-xs">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder={ENGLISH_TEXT.passwordPlaceholder}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:outline-none transition-all pr-10
                      ${
                        fieldErrors.password
                          ? "border-red-500 focus:ring-red-200"
                          : "border-gray-300 focus:ring-[#4419cd]/20 focus:border-[#4419cd]"
                      }`}
                    onChange={handleChange}
                    value={values.password}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-3 flex items-center text-gray-500"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? ENGLISH_TEXT.hidePassword
                        : ENGLISH_TEXT.showPassword
                    }
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1 text-red-500 text-xs">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {/* Forgot Password Link - Only show for login */}
              {type === "login" && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-sm text-[#4419cd] hover:text-[#6d28d9] hover:underline transition-colors"
                  >
                    {ENGLISH_TEXT.forgotPassword}
                  </button>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full py-3 px-4 bg-gradient-to-r from-[#4419cd] to-[#6d28d9] text-white font-semibold rounded-lg shadow-md transition-all
                  hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4419cd]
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
                  ENGLISH_TEXT.continue
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="py-4 px-6 border-t border-gray-200 bg-gray-50">
          <p className="text-center text-gray-600 text-sm">
            {type === "login" ? (
              <>
                {ENGLISH_TEXT.noAccount}{" "}
                <button
                  className="text-[#4419cd] font-medium hover:text-[#6d28d9] hover:underline transition-colors"
                  onClick={() => {
                    dispatch({
                      type: reducerCases.TOGGLE_SIGNUP_MODAL,
                      showSignupModal: true,
                    });
                    dispatch({
                      type: reducerCases.TOGGLE_LOGIN_MODAL,
                      showLoginModal: false,
                    });
                  }}
                >
                  {ENGLISH_TEXT.createAccount}
                </button>
              </>
            ) : (
              <>
                {ENGLISH_TEXT.haveAccount}{" "}
                <button
                  className="text-[#4419cd] font-medium hover:text-[#6d28d9] hover:underline transition-colors"
                  onClick={() => {
                    dispatch({
                      type: reducerCases.TOGGLE_SIGNUP_MODAL,
                      showSignupModal: false,
                    });
                    dispatch({
                      type: reducerCases.TOGGLE_LOGIN_MODAL,
                      showLoginModal: true,
                    });
                  }}
                >
                  {ENGLISH_TEXT.login}
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthWrapper;
