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
import {
  RiInformationLine,
  RiMapPinLine,
  RiQuestionLine,
  RiBookOpenLine,
  RiLoginBoxLine,
  RiUserAddLine,
  RiCarWashingLine,
  RiServiceLine,
  RiListCheck,
  RiUserLine,
  RiLogoutBoxLine,
  RiCloseLine,
} from "react-icons/ri";

function Header() {
  const [cookies] = useCookies();
  const router = useRouter();
  const [navFixed, setNavFixed] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showLocations, setShowLocations] = useState(false);
  const [showDotsMenu, setShowDotsMenu] = useState(false);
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
      if (showDotsMenu) setShowDotsMenu(false);
    };
    if (isContextMenuVisible || isMobileMenuOpen || showDotsMenu) {
      window.addEventListener("click", clickListener);
    }
    return () => {
      window.removeEventListener("click", clickListener);
    };
  }, [isContextMenuVisible, isMobileMenuOpen, showDotsMenu]);

  // Prevent body scroll when modals are open
  useEffect(() => {
    if (showHowItWorks || showLocations) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showHowItWorks, showLocations]);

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

  // Dots menu data for non-logged in users
  const DotsMenuData = [
    {
      name: "Our Story",
      callback: (e) => {
        e.stopPropagation();
        setShowDotsMenu(false);
        router.push("/our-story");
      },
    },
    {
      name: "Log in",
      callback: (e) => {
        e.stopPropagation();
        setShowDotsMenu(false);
        handleLogin();
      },
    },
    {
      name: "Sign up",
      callback: (e) => {
        e.stopPropagation();
        setShowDotsMenu(false);
        handleSignup();
      },
    },
    {
      name: "For Car wash Partners",
      callback: (e) => {
        e.stopPropagation();
        setShowDotsMenu(false);
        router.push("/car-wash-partners");
      },
    },
  ];

  const LoggedInDotsMenuData = [
    {
      name: "Our Story",
      callback: (e) => {
        e.stopPropagation();
        setShowDotsMenu(false);
        router.push("/our-story");
      },
    },
    {
      name: "Log out",
      callback: (e) => {
        e.stopPropagation();
        setShowDotsMenu(false);
        logout();
      },
    },
    {
      name: "For Car wash Partners",
      callback: (e) => {
        e.stopPropagation();
        setShowDotsMenu(false);
        router.push("/car-wash-partners");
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
                className="text-white font-medium transition-colors duration-200 px-3 py-2 rounded-md"
              >
                Create Service
              </Link>
              <Link
                href="/seller/gigs"
                className="text-white font-medium transition-colors duration-200 px-3 py-2 rounded-md"
              >
                My Services
              </Link>
            </>
          )}

          {/* Orders link for both seller and buyer */}
          <button
            onClick={handleOrdersNavigate}
            className="text-white font-medium transition-colors duration-200 px-3 py-2 rounded-md"
          >
            Orders
          </button>
        </>
      ) : (
        <>
          {/* Three Purple Dots Menu */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowDotsMenu(!showDotsMenu);
              }}
              className="flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 ml-3"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                color="#fff"
              >
                <circle cx="12" cy="6" r="2" fill="currentColor" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <circle cx="12" cy="18" r="2" fill="currentColor" />
              </svg>
            </button>

            {/* Dots Menu Dropdown */}
            {showDotsMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                {DotsMenuData.map((item, index) => (
                  <button
                    key={index}
                    onClick={item.callback}
                    className="w-full text-left px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-second transition-colors duration-200 font-medium"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </>
  );

  return (
    <>
      <header
        className={`bg-gradient-to-r from-main to-seventh text-white py-4 px-4 flex justify-between items-center z-20 transition-all duration-300 `}
      >
        {/* Logo */}
        <div className="logo-container flex items-center">
          <Link href="/">
            <Image
              src="/logo-neww.png"
              alt="SPONGEE Logo"
              width={35}
              height={35}
              className="cursor-pointer"
            />
          </Link>
          <span className="text-3xl text-white font-medium ml-3 [letter-spacing:1px] pb-1">
            spongee
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {/* How it Works Button */}
          <button className="text-white font-medium transition-colors duration-200 px-3 py-2 rounded-md">
            About us
          </button>
          <button
            className="text-white font-medium transition-colors duration-200 px-3 py-2 rounded-md"
            onClick={() => setShowHowItWorks(true)}
          >
            How it works
          </button>

          {/* Locations Button */}
          <button
            className="text-white font-medium transition-colors duration-200 px-3 py-2 rounded-md"
            onClick={() => setShowLocations(true)}
          >
            Locations
          </button>
          <button className="text-white font-medium transition-colors duration-200 px-3 py-2 rounded-md">
            FAQs
          </button>

          <NavLinks />

          {/* User Avatar for logged in users */}
          {userInfo && (
            <div
              className="cursor-pointer relative flex"
              onClick={(e) => {
                e.stopPropagation();
                setIsContextMenuVisible(true);
                setShowDotsMenu(false);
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
                <div className="bg-gradient-to-br from-main to-main h-10 w-10 flex items-center justify-center rounded-full relative shadow-md hover:shadow-lg transition-shadow duration-200">
                  <span className="text-xl text-white font-medium">
                    {userInfo?.email && userInfo.email.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDotsMenu(!showDotsMenu);
                }}
                className="flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 ml-3"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  color="#fff"
                >
                  <circle cx="12" cy="6" r="2" fill="currentColor" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                  <circle cx="12" cy="18" r="2" fill="currentColor" />
                </svg>
              </button>
              {showDotsMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                  {LoggedInDotsMenuData.map((item, index) => (
                    <button
                      key={index}
                      onClick={item.callback}
                      className="w-full text-left px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-second transition-colors duration-200 font-medium"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          variant="ghost"
          className="lg:hidden p-2 rounded-md transition-colors duration-200 hover:bg-none"
          onClick={(e) => {
            e.stopPropagation();
            setIsMobileMenuOpen(!isMobileMenuOpen);
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            color="#fff"
          >
            <circle cx="12" cy="6" r="2" fill="#fff" />
            <circle cx="12" cy="12" r="2" fill="#fff" />
            <circle cx="12" cy="18" r="2" fill="#fff" />
          </svg>
        </button>

        {/* Context Menu */}
        {isContextMenuVisible && <ContextMenu data={ContextMenuData} />}
      </header>

      {/* How It Works Full-Page Modal */}
      {showHowItWorks && (
        <div className="fixed inset-0 z-[110] bg-black/50  flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Close Button */}
            <button
              onClick={() => setShowHowItWorks(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 z-10"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>

            <div className="p-8">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-second mb-4">
                  What is spongee?
                </h1>
                <p className="text-xl text-gray-900 max-w-3xl mx-auto">
                  <strong>
                    spongee is a car wash discovery platform where you get up to
                    50% off your car wash!
                  </strong>
                </p>
                <p className="text-lg text-gray-700 mt-4 max-w-3xl mx-auto">
                  Car washes use spongee to fill empty time slots. You pay a
                  small booking fee and enjoy a great car wash experience at
                  half the price.
                </p>
              </div>

              <div className="mb-12">
                <h2 className="text-3xl font-bold text-second mb-8 text-center">
                  How it Works
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                  {/* Step 1 */}
                  <div className="text-center">
                    <div className="w-16 h-16 bg-second text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      1
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                      Discover Local Car Washes
                    </h3>
                    <p className="text-gray-600">
                      Use our location/postcode search to find trusted car
                      washes near you—available at unbeatable off-peak prices.
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="text-center">
                    <div className="w-16 h-16 bg-second text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      2
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                      Book in 3 Simple Steps
                    </h3>
                    <div className="text-gray-600 space-y-2">
                      <p>• Choose a time & location</p>
                      <p>
                        • Enter your vehicle details (up to 2 cars per booking)
                      </p>
                      <p>
                        • Confirm & pay a small booking fee via Stripe, Apple
                        Pay, or Google Pay
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="text-center">
                    <div className="w-16 h-16 bg-second text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      3
                    </div>
                    <h3 className="text-xl font-bold mb-3">Show Up & Shine</h3>
                    <p className="text-gray-600">
                      Arrive at your selected car wash on time. Your booking is
                      already confirmed—just check in and shine.
                    </p>
                  </div>

                  {/* Step 4 */}
                  <div className="text-center">
                    <div className="w-16 h-16 bg-second text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      4
                    </div>
                    <h3 className="text-xl font-bold mb-3">Save & Repeat</h3>
                    <p className="text-gray-600">
                      Enjoy up to 50% off your car wash. Rate your experience
                      and rebook in seconds next time.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-6 text-center">
                <h3 className="text-2xl font-bold text-second mb-4">
                  No hidden fees. Just great car washes at half the price.
                </h3>
                <Button
                  className="!bg-second text-white font-semibold px-8 py-3 text-lg shadow-md hover:shadow-lg transition-all duration-200"
                  onClick={() => setShowHowItWorks(false)}
                >
                  Start Booking Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Locations Full-Page Modal */}
      {showLocations && (
        <div className="fixed inset-0 z-[110] bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Close Button */}
            <button
              onClick={() => setShowLocations(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 z-10"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>

            <div className="p-8">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-second mb-4">
                  Our Locations
                </h1>
                <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                  Find quality car washes near you across the UK
                </p>
              </div>

              {/* London Section */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-second mb-6 text-center">
                  London
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-purple-50 rounded-lg p-6 text-center hover:bg-purple-100 transition-colors duration-200">
                    <h3 className="text-xl font-semibold mb-2">North London</h3>
                    <p className="text-gray-600">
                      Multiple locations available
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6 text-center hover:bg-purple-100 transition-colors duration-200">
                    <h3 className="text-xl font-semibold mb-2">
                      North West London
                    </h3>
                    <p className="text-gray-600">
                      Multiple locations available
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6 text-center hover:bg-purple-100 transition-colors duration-200">
                    <h3 className="text-xl font-semibold mb-2">East London</h3>
                    <p className="text-gray-600">
                      Multiple locations available
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6 text-center hover:bg-purple-100 transition-colors duration-200">
                    <h3 className="text-xl font-semibold mb-2">
                      Central London
                    </h3>
                    <p className="text-gray-600">
                      Multiple locations available
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6 text-center hover:bg-purple-100 transition-colors duration-200">
                    <h3 className="text-xl font-semibold mb-2">
                      South East London
                    </h3>
                    <p className="text-gray-600">
                      Multiple locations available
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6 text-center hover:bg-purple-100 transition-colors duration-200">
                    <h3 className="text-xl font-semibold mb-2">West London</h3>
                    <p className="text-gray-600">
                      Multiple locations available
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6 text-center hover:bg-purple-100 transition-colors duration-200">
                    <h3 className="text-xl font-semibold mb-2">
                      South West London
                    </h3>
                    <p className="text-gray-600">
                      Multiple locations available
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6 text-center hover:bg-purple-100 transition-colors duration-200">
                    <h3 className="text-xl font-semibold mb-2">South London</h3>
                    <p className="text-gray-600">
                      Multiple locations available
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6 text-center hover:bg-purple-100 transition-colors duration-200">
                    <h3 className="text-xl font-semibold mb-2">
                      All of London
                    </h3>
                    <p className="text-gray-600">View all locations</p>
                  </div>
                </div>
              </div>

              {/* Other UK Cities Section */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-second mb-6 text-center">
                  More U.K Cities
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    "Bath",
                    "Belfast",
                    "Birmingham",
                    "Brighton",
                    "Bristol",
                    "Cardiff",
                    "Edinburgh",
                    "Glasgow",
                    "Leeds",
                    "Liverpool",
                    "Manchester",
                    "Newcastle upon Tyne",
                    "Nottingham",
                    "Oxford",
                    "Southampton",
                  ].map((city) => (
                    <div
                      key={city}
                      className="bg-gray-50 rounded-lg p-4 text-center hover:bg-gray-100 transition-colors duration-200"
                    >
                      <h3 className="text-lg font-semibold">{city}</h3>
                      <p className="text-sm text-gray-600">Coming soon</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-6 text-center">
                <h3 className="text-2xl font-bold text-second mb-4">
                  Ready to find a car wash near you?
                </h3>
                <Button
                  className="!bg-second text-white font-semibold px-8 py-3 text-lg shadow-md hover:shadow-lg transition-all duration-200"
                  onClick={() => setShowLocations(false)}
                >
                  Search Locations
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[101] bg-black/50 bg-opacity-50"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="absolute top-0 right-0 w-80 h-full bg-white shadow-2xl transform transition-transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-main">Menu</h2>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-purple-50 rounded-full transition-colors duration-200"
                >
                  <RiCloseLine className="w-6 h-6 text-black" />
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
                    <div className="bg-gradient-to-br from-second to-seventh h-12 w-12 flex items-center justify-center rounded-full shadow-md">
                      <span className="text-xl text-white font-medium">
                        {userInfo?.email &&
                          userInfo.email.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div>
                    <p className="text-[13px] text-gray-800">
                      {userInfo?.fullName || userInfo?.email}
                    </p>
                    <p className="text-[12px] text-black">
                      {isSeller ? "Partner" : "Member"}
                    </p>
                  </div>
                </div>
              )}

              {/* Mobile Navigation Links with Icons */}
              <nav className="space-y-2 mt-20">
                {/* Mobile How it Works */}
                <button
                  onClick={() => {
                    setShowHowItWorks(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                >
                  <RiInformationLine className="w-5 h-5 mr-3 text-second" />
                  How it Works
                </button>

                {/* Mobile Locations */}
                <button
                  onClick={() => {
                    setShowLocations(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                >
                  <RiMapPinLine className="w-5 h-5 mr-3 text-second" />
                  Locations
                </button>

                {userInfo ? (
                  <>
                    {isSeller && (
                      <>
                        <Link
                          href="/seller/gigs/create"
                          className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <RiServiceLine className="w-5 h-5 mr-3 text-second" />
                          Create Service
                        </Link>
                        <Link
                          href="/seller/gigs"
                          className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <RiListCheck className="w-5 h-5 mr-3 text-second" />
                          My Services
                        </Link>
                      </>
                    )}

                    <button
                      onClick={() => {
                        handleOrdersNavigate();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                    >
                      <RiListCheck className="w-5 h-5 mr-3 text-second" />
                      Orders
                    </button>

                    <Link
                      href="/profile"
                      className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <RiUserLine className="w-5 h-5 mr-3 text-second" />
                      Profile
                    </Link>

                    <button
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                    >
                      <RiLogoutBoxLine className="w-5 h-5 mr-3 text-second" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    {/* Mobile Dots Menu Items for Non-logged Users */}
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        router.push("/faqs");
                      }}
                      className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                    >
                      <RiQuestionLine className="w-5 h-5 mr-3 text-second" />
                      FAQs
                    </button>

                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        router.push("/our-story");
                      }}
                      className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                    >
                      <RiBookOpenLine className="w-5 h-5 mr-3 text-second" />
                      Our Story
                    </button>

                    <button
                      onClick={() => {
                        handleLogin();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                    >
                      <RiLoginBoxLine className="w-5 h-5 mr-3 text-second" />
                      Log in
                    </button>

                    <button
                      onClick={() => {
                        handleSignup();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                    >
                      <RiUserAddLine className="w-5 h-5 mr-3 text-second" />
                      Sign up
                    </button>

                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        router.push("/car-wash-partners");
                      }}
                      className="flex items-center w-full text-left px-4 py-3 text-black hover:bg-purple-50 rounded-lg transition-colors duration-200 font-medium"
                    >
                      <RiCarWashingLine className="w-5 h-5 mr-3 text-second" />
                      For Car Wash Partners
                    </button>
                  </>
                )}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* {navFixed && <div className="h-[64px] lg:h-20"></div>} */}

      <AuthModals />
    </>
  );
}

export default Header;
