import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/store/StoreProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { PlayerBar } from "@/components/player/PlayerBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PulseStream — Team Music App",
  description: "Collaborative Music Streaming App built with Next.js, TypeScript, and Redux Toolkit",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var raw=localStorage.getItem("pulsestream-theme");if(!raw)return;var p;try{p=JSON.parse(raw)}catch(e){p=raw}var m=typeof p==="string"?p:p&&p.mode;if(m==="light"||m==="dark"){document.documentElement.dataset.theme=m;var c=p&&typeof p==="object"?p.accentColor:null;if(typeof c==="string"&&/^#[0-9a-fA-F]{6}$/.test(c))document.documentElement.style.setProperty("--accent",c)}}catch(e){console.error("Unable to restore the saved theme preference.",e)}})()`,
          }}
        />
      </head>
      <body className="h-full flex flex-col overflow-hidden">
        <Suspense fallback={null}>
          <StoreProvider>
            <div className="flex flex-1 min-h-0">
              <Sidebar />
              <div className="flex flex-1 flex-col min-w-0">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6">{children}</main>
              </div>
            </div>
            <PlayerBar />
          </StoreProvider>
        </Suspense>
      </body>
    </html>
  );
}