import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  metadataBase: new URL("https://divyavishalini.dev"),
  title: "Divya Vishalini S T | Full Stack Developer & Data Analyst",
  description:
    "Portfolio of Divya Vishalini S T — Full Stack Developer, Data Analyst, and Computer Science Engineering student. Specializing in React, Node.js, Power BI, and Machine Learning.",
  keywords: [
    "Divya Vishalini",
    "Full Stack Developer",
    "Data Analyst",
    "Power BI Developer",
    "React Developer",
    "Computer Science Engineering",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Divya Vishalini S T" }],
  openGraph: {
    title: "Divya Vishalini S T | Full Stack Developer & Data Analyst",
    description:
      "Full Stack Developer & Data Analyst building impactful web applications and data-driven dashboards.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Divya Vishalini S T | Full Stack Developer & Data Analyst",
    description:
      "Full Stack Developer & Data Analyst building impactful web applications and data-driven dashboards.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#06070f] text-slate-200 font-body antialiased selection:bg-violet-500/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to main content
        </a>
        <LoadingScreen />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
