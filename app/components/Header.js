"use client";
import React, { useEffect, useState } from "react";
import { Button } from "./ui/Button";
import Link from "next/link";
import Image from "next/image";
import { useCookies } from "react-cookie";
import axios from "axios";
import { GET_USER_INFO, HOST } from "../utils/constants";
import ContextMenu from "./ContextMenu";
import { useStateProvider } from "../context/StateContext";
import { reducerCases } from "../context/constants";
import { useRouter } from "next/navigation";
import { useLogout } from "../hooks/useLogout";
import AuthModals from "./AuthModals";

function Header() {
  const [cookies] = useCookies();
  const router = useRouter();
  const [navFixed, setNavFixed] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [{ showLoginModal, showSignupModal, isSeller, userInfo }, dispatch] =
    useStateProvider();
  const { logout } = useLogout();

  const handleLogin = () => {
    if (showSignupModal) {
      dispatch({
        type: reducerCases.TOGGLE_SIGNUP_MODAL,
        showSignupModal: false,
      });
    }
    dispatch({
      type: reducerCases.TOGGLE_LOGIN_MODAL,
      showLoginModal: true,
    });
  };

  const handleSignup = () => {
    if (showLoginModal) {
      dispatch({
        type: reducerCases.TOGGLE_LOGIN_MODAL,
        showLoginModal: false,
      });
    }
    dispatch({
      type: reducerCases.TOGGLE_SIGNUP_MODAL,
      showSignupModal: true,
    });
  };

  useEffect(() => {
    if (router.pathname === "/") {
      const positionNavbar = () => {
        window.pageYOffset > 0 ? setNavFixed(true) : setNavFixed(false);
      };
      window.addEventListener("scroll", positionNavbar);
      return () => window.removeEventListener("scroll", positionNavbar);
    } else {
      setNavFixed(true);
    }
  }, [router.pathname]);

  const handleOrdersNavigate = () => {
    if (isSeller) {
      router.push("/seller/orders");
    } else {
      router.push("/buyer/orders");
    }
  };

  const handleModeSwitch = () => {
    if (isSeller) {
      dispatch({ type: reducerCases.SWITCH_MODE });
      router.push("/buyer/orders");
    } else {
      dispatch({ type: reducerCases.SWITCH_MODE });
      router.push("/seller");
    }
  };

  useEffect(() => {
    
    setIsLoaded(true);
    
    if (cookies.jwt && !userInfo) {
      const getUserInfo = async () => {
        try {
          const {
            data: { user },
          } = await axios.post(
            GET_USER_INFO,
            {},
            {
              withCredentials: true,
              headers: {
                Authorization: `Bearer ${cookies.jwt}`,
              },
            }
          );

          let projectedUserInfo = { ...user };
          if (user.image) {
            const isAbsoluteUrl = user.image.startsWith("http");
            projectedUserInfo = {
              ...projectedUserInfo,
              imageName: isAbsoluteUrl ? user.image : HOST + "/" + user.image,
            };
          }
          delete projectedUserInfo.image;
          dispatch({
            type: reducerCases.SET_USER,
            userInfo: projectedUserInfo,
          });
          
          if (user.isProfileSet === false) {
            router.push("/profile");
          }
        } catch (err) {
          console.log(err);
        }
      };

      getUserInfo();
    }
  }, [cookies, userInfo, dispatch]);

  const [isContextMenuVisible, setIsContextMenuVisible] = useState(false);

  useEffect(() => {
    const clickListener = (e) => {
      e.stopPropagation();
      if (isContextMenuVisible) setIsContextMenuVisible(false);
      if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    };
    if (isContextMenuVisible || isMobileMenuOpen) {
      window.addEventListener("click", clickListener);
    }
    return () => {
      window.removeEventListener("click", clickListener);
    };
  }, [isContextMenuVisible, isMobileMenuOpen]);

  const ContextMenuData = [
    {
      name: "Profile",
      callback: (e) => {
        e.stopPropagation();
        setIsContextMenuVisible(false);
        router.push("/profile");
      },
    },
    {
      name: "Logout",
      callback: (e) => {
        e.stopPropagation();
        setIsContextMenuVisible(false);
        logout();
      },
    },
  ];

  const NavLinks = () => (
    <>
      {userInfo ? (
        <>
          {/* Seller specific links */}
          {isSeller && (
            <>
              <Link 
                href="/seller/gigs/create"
                className="text-black hover:text-black font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-purple-50"
              >
                Create Service
              </Link>
              <Link 
                href="/seller/gigs"
                className="text-black hover:text-black font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-purple-50"
              >
                My Services
              </Link>
            </>
          )}
          
          {/* Orders link for both seller and buyer */}
          <button
            onClick={handleOrdersNavigate}
            className="text-black hover:text-black font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-purple-50"
          >
            Orders
          </button>
          
          {/* Profile and Logout */}
          <Link 
            href="/profile"
            className="text-black hover:text-black font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-purple-50"
          >
            Profile
          </Link>
          
          <button
            onClick={logout}
            className="text-white bg-[#4419cd] ml-3 font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-purple-600"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Button
            variant="link"
            className="border ml-3 border-[#4419cd] !text-[#4419cd] rounded-lg font-medium"
            onClick={handleLogin}
          >
            Login
          </Button>
          <Button
            className="!bg-[#4419cd] text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200"
            onClick={handleSignup}
          >
            Sign Up
          </Button>
        </>
      )}
    </>
  );

  return (
    <>
      <header 
        className={`bg-white text-[#4419cd] py-4 px-6 flex justify-between items-center shadow-lg z-20 transition-all duration-300 ${
          navFixed ? 'fixed z-[105] top-0 left-0 right-0 shadow-xl' : 'relative'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            {/* <h1 className="text-3xl font-bold cursor-pointer bg-gradient-to-r from-[#4419cd] to-[#4d1deb] bg-clip-text text-transparent hover:from-purple-600 hover:to-purple-700 transition-all duration-300">
              SPONGEE
            </h1> */}
            <Image
              src="/logo.png"
              alt="SPONGEE Logo"
              width={60}
              height={60}
              className="cursor-pointer"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          <NavLinks />
          
          {/* User Avatar for logged in users */}
          {userInfo && (
            <div
              className="cursor-pointer relative"
              onClick={(e) => {
                e.stopPropagation();
                setIsContextMenuVisible(true);
              }}
              title="Account Settings"
            >
              {userInfo?.imageName ? (
                <Image
                  src={userInfo.imageName}
                  alt="Profile"
                  width={40}
                  height={40}
                  className="rounded-full w-10 h-10 border-2 border-[#7338f1] hover:border-purple-300 transition-colors duration-200"
                />
              ) : (
                <div className="bg-gradient-to-br from-[#7338f1] to-purple-600 h-10 w-10 flex items-center justify-center rounded-full relative shadow-md hover:shadow-lg transition-shadow duration-200">
                  <span className="text-xl text-white font-medium">
                    {userInfo?.email && userInfo.email.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <Button 
          variant="ghost" 
          className="lg:hidden p-2 hover:bg-purple-50 rounded-md transition-colors duration-200"
          onClick={(e) => {
            e.stopPropagation();
            setIsMobileMenuOpen(!isMobileMenuOpen);
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-black"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </Button>

        {/* Context Menu */}
        {isContextMenuVisible && <ContextMenu data={ContextMenuData} />}
      </header>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[101] bg-black/50 bg-opacity-50" onClick={() => setIsMobileMenuOpen(false)}>
          <div 
            className="absolute top-0 right-0 w-80 h-full bg-white shadow-2xl transform transition-transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-black">Menu</h2>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-purple-50 rounded-full transition-colors duration-200"
                >
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
              
              {/* User Info in Mobile */}
              {userInfo && (
                <div className="flex items-center space-x-4 mb-8 p-4 bg-purple-50 rounded-lg">
                  {userInfo?.imageName ? (
                    <Image
                      src={userInfo.imageName}
                      alt="Profile"
                      width={50}
                      height={50}
                      className="rounded-full border-2 border-purple-200"
                    />
                  ) : (
                    <div className="bg-gradient-to-br from-[#7338f1] to-purple-600 h-12 w-12 flex items-center justify-center rounded-full shadow-md">
                      <span className="text-xl text-white font-medium">
                        {userInfo?.email && userInfo.email.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-gray-800">{userInfo?.fullName || userInfo?.email}</p>
                    <p className="text-sm text-black">{isSeller ? 'Beauty Expert' : 'Member'}</p>
                  </div>
                </div>
              )}
              
              {/* Mobile Navigation Links */}
              <nav className="space-y-4 mt-20 text-center">
                {userInfo ? (
                  <>
                    {isSeller && (
                      <>
                        <Link 
                          href="/seller/gigs/create"
                          className="block w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          Create Service
                        </Link>
                        <Link 
                          href="/seller/gigs"
                          className="block w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          My Services
                        </Link>
                      </>
                    )}
                    
                    <button
                      onClick={() => {
                        handleOrdersNavigate();
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                    >
                      Orders
                    </button>
                    
                    <Link 
                      href="/profile"
                      className="block w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Profile
                    </Link>
                    
                    <button
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-3 bg-purple-500 text-white hover:bg-purple-400 rounded-lg transition-colors duration-200 font-medium"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        handleLogin();
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-3 text-white bg-[#4419cd] rounded-lg transition-colors duration-200 font-medium"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => {
                        handleSignup();
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-3 text-white bg-[#4419cd] rounded-lg transition-colors duration-200 font-medium"
                    >
                      Sign Up
                    </button>
                    <button
                      onClick={() => {
                        handleSignup();
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-3 bg-[#4419cd] text-white hover:bg-purple-600 rounded-lg transition-colors duration-200 font-medium shadow-md"
                    >
                      Join as Partner
                    </button>
                  </>
                )}
              </nav>
            </div>
          </div>
        </div>
      )}
      
      {navFixed && <div className="h-20"></div>}

      <AuthModals />
    </>
  );
}

export default Header;