// app/layout.js
import { Tajawal } from "next/font/google";
import "./globals.css";
import StateProvider from "./context/StateContext";
import ClientLayout from "./components/ClientLayout";

export const metadata = {
  metadataBase: new URL('https://spongee-front-git-main-remoons-projects.vercel.app'),
  title: "Spongee | Book Discounted Local Car Washes & Manage Services Easily",
  description:
    "Discover Spongee, your mobile-first platform for booking discounted off-peak car washes with local providers. Enjoy seamless customer bookings, partner management, and admin tools for pricing and analytics. Coming soon as a mobile app!",
  icons: {
    icon: [{ url: "/spongee-favi.jpg" }],
  },
  openGraph: {
    title: "Spongee: Book Discounted Car Washes Near You",
    description:
      "Spongee connects you with local car washes offering discounted off-peak services. Book easily, manage partnerships, and enjoy a seamless experience. Mobile app coming soon!",
    url: "https://spongee-front-git-main-remoons-projects.vercel.app",
    site_name: "Spongee",
    images: [
      {
        url: "/spongee-og.jpg",
        width: 1200,
        height: 630,
        alt: "Spongee car wash booking platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

const tajawal = Tajawal({
  weight: ["400", "700"],
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${tajawal.variable} antialiased mb-auto mx-auto w-full`}>
        <StateProvider>
          <ClientLayout>{children}</ClientLayout>
        </StateProvider>
      </body>
    </html>
  );
}