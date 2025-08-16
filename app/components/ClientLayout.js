"use client";

import { useStateProvider } from "../context/StateContext";
import Header from "./Header";
import Footer from "./Footer";
import AuthWrapper from "./AuthWrapper";
import { CookiesProvider } from "react-cookie";

export default function ClientLayout({ children }) {
  const [{ showLoginModal, showSignupModal }] = useStateProvider();

  return (
    <>
      <CookiesProvider>
        {showLoginModal && <AuthWrapper type="login" />}
        {showSignupModal && <AuthWrapper type="signup" />}
        <Header />
        {children}
        <Footer />
      </CookiesProvider>
    </>
  );
}
