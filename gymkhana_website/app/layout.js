import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/context/AuthProvider";

// Redesign: Inter everywhere, Noto Sans Devanagari for the Hindi line.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const notoDeva = Noto_Sans_Devanagari({
  variable: "--font-noto-deva",
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Students' Gymkhana - IIT Indore",
  description: "An Organization for IIT Indore Students",
  icons: {
    icon: "/main_logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Body stays dark so the pages that were not part of the redesign
          (dashboard, members, IBCC, council detail...) look exactly as before.
          Redesigned pages set their own light background. */}
      <body
        className={`${inter.variable} ${notoDeva.variable} antialiased min-h-screen text-white bg-black`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
