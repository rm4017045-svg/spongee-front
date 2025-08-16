'use client';
import { useCookies } from "react-cookie";
import { useRouter } from "next/navigation";
import { useStateProvider } from "../context/StateContext";
import { reducerCases } from "../context/constants";
import axios from "axios";
import { LOGOUT_ROUTE } from "../utils/constants";

export const useLogout = () => {
  const [cookies, , removeCookie] = useCookies(["jwt"]);
  const router = useRouter();
  const [, dispatch] = useStateProvider();

  const logout = async () => {
    try {
      if (cookies.jwt) {
        await axios.post(
          LOGOUT_ROUTE,
          {},
          {
            withCredentials: true,
            headers: {
              Authorization: `Bearer ${cookies.jwt}`,
            },
          }
        );
      }
    } catch (error) {
      console.log("Backend logout error:", error);
    } finally {
      // Remove JWT cookie
      removeCookie("jwt", { path: "/" });
      
      // Reset application state
      dispatch({ type: reducerCases.LOGOUT_USER });
      
      // Redirect to home page
      router.push("/");
    }
  };

  return { logout };
};