import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata = {
  title: "Shaik Arif | Cinematic Developer Portfolio",
  description:
    "Portfolio of Shaik Arif — Developer passionate about modern, interactive, and responsive web experiences. Pursuing MCA in Hyderabad, India.",
  keywords: [
    "Shaik Arif",
    "Arif",
    "Frontend Developer",
    "Full-Stack Developer",
    "React",
    "Node.js",
    "MCA",
    "Hyderabad",
  ],
  authors: [{ name: "Shaik Arif" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${mono.variable} scroll-smooth dark`}
    >
      <body className="bg-[#050505] text-[#ededed] font-sans antialiased selection:bg-[#a3e635] selection:text-black overflow-x-hidden min-h-screen">
        {children}
      </body>
    </html>
  );
}
