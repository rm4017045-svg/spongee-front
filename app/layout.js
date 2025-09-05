// app/layout.js
import { Public_Sans, Open_Sans } from "next/font/google";
import "./globals.css";
import StateProvider from "./context/StateContext";
import ClientLayout from "./components/ClientLayout";

export const metadata = {
  metadataBase: new URL('https://spongee-front.vercel.app'),
  title: "spongee | Book Discounted Local Car Washes & Manage Services Easily",
  description:
    "Discover spongee, your mobile-first platform for booking discounted off-peak car washes with local providers. Enjoy seamless customer bookings, partner management, and admin tools for pricing and analytics. Coming soon as a mobile app!",
  icons: {
    icon: [{ url: "https://spongee-front.vercel.app/favi-spongee.png" }],
  },
  openGraph: {
    title: "spongee: Book Discounted Car Washes Near You",
    description:
      "spongee connects you with local car washes offering discounted off-peak services. Book easily, manage partnerships, and enjoy a seamless experience. Mobile app coming soon!",
    url: "https://spongee-front.vercel.app",
    site_name: "spongee",
    images: [
      {
        url: "/spongee-og.jpg",
        width: 1200,
        height: 630,
        alt: "spongee car wash booking platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

// Public Sans for headings/titles
const publicSans = Public_Sans({
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-public-sans",
  subsets: ["latin"],
});

// Open Sans for body text/paragraphs
const openSans = Open_Sans({
  weight: ["300", "400", "500", "600", "700","800"],
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${publicSans.variable} ${openSans.variable} antialiased mb-auto mx-auto w-full`}>
        <StateProvider>
          <ClientLayout>{children}</ClientLayout>
        </StateProvider>
      </body>
    </html>
  );
}