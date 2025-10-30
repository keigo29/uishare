import type { Metadata } from "next";
import { Geist, Geist_Mono, Zen_Kaku_Gothic_Antique } from "next/font/google";
import "./globals.css";
import "@/styles/globals.scss";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UI HAB",
  description: "みんなで作るUI",
};

const ZenKakuGothicNew = Zen_Kaku_Gothic_Antique({
    display: 'swap',
    weight: ['400', '700'],
    preload: false,
     variable: "--font-zen-kaku-gothic-new"
   })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
        <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@100;200;300;400;500;700;900&display=swap"
    rel="stylesheet"
        />
        </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${ZenKakuGothicNew.variable}`}>
        <main className="main">
        {children}
        
        </main>
      </body>
    </html>
  );
}
