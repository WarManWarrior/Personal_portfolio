import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Siddheshwar Dubey | Full Stack Developer & AI Engineer",
  description:
    "Computer Science undergraduate specializing in Full Stack Development and Artificial Intelligence. Experienced in React, Next.js, Spring Boot, and AI-powered solutions.",
  keywords: [
    "Siddheshwar Dubey",
    "Full Stack Developer",
    "AI Engineer",
    "React",
    "Next.js",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Siddheshwar Dubey" }],
  openGraph: {
    title: "Siddheshwar Dubey | Full Stack Developer & AI Engineer",
    description:
      "Computer Science undergraduate specializing in Full Stack Development and Artificial Intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
