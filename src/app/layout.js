import { Playfair_Display, Nunito } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  title: "I'm Really Sorry, My Love ❤️ | 100 Languages",
  description:
    "A heartfelt romantic apology expressed in 100 different languages. One heart, one sorry.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${nunito.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-gradient-to-br from-[#FCE4EC] via-[#FFFFFF] to-[#E3F2FD] text-[#455A64] font-sans overflow-x-hidden selection:bg-[#F8BBD0] selection:text-[#455A64]">
        {children}
      </body>
    </html>
  );
}
