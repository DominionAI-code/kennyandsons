import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "700", "900"],
});

export const metadata = {
  title: "Kenny Emma & Sons Enterprise | Bulk Agricultural Produce Nigeria",
  description:
    "Premium bulk supply of Cashew, Cocoa, Maize, and Grains. Your trusted agricultural partner in Nigeria.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased bg-white text-gray-900 font-sans`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
