import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SideNavBar from "@/components/SideNavBar";
import TopNavBar from "@/components/TopNavBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Logistics OS - Global Command",
  description: "Logistics and procurement management platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetBrainsMono.variable} h-full antialiased light`}
    >
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body-md text-body-md min-h-screen flex">
        <SideNavBar />
        <div className="flex-1 flex flex-col md:ml-sidebar-width min-h-screen">
          <TopNavBar />
          <main className="flex-1 mt-16 p-margin-mobile md:p-margin-desktop bg-surface overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
