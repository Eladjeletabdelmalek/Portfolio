import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdelmalek Eladjelet | AI/ML Engineer & Data Science",
  description:
    "Futuristic technical portfolio of Abdelmalek Eladjelet — AI/ML Engineer, Multimodal LLM Researcher, and final-year Data Science & AI student at Saad Dahleb University (Blida 1), Algeria.",
  keywords: [
    "Abdelmalek Eladjelet",
    "AI Engineer",
    "Machine Learning",
    "Multimodal LLM",
    "Data Science",
    "Blida 1",
    "Algeria",
    "Flutter",
    "FastAPI",
  ],
  openGraph: {
    title: "Abdelmalek Eladjelet | AI/ML Engineer",
    description:
      "Python and PyTorch for modeling, FastAPI and Flutter for shipping it. Multimodal medical imaging, voice RAG IVR, computer vision, and Kaggle builds.",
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
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#050507] font-sans text-[#F4F4F5] selection:bg-[#00F0FF]/25 selection:text-[#00F0FF]">
        {children}
      </body>
    </html>
  );
}
