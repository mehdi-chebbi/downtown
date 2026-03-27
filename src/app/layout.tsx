import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Downtown Lounge | Coffee Shop & Lounge in L'Aouina & Bardo, Tunisia",
  description:
    "Welcome to Downtown Lounge - Your cozy coffee spot in L'Aouina and Bardo, Tunisia. Premium coffee, delicious breakfast, and unforgettable moments since 2015.",
  icons: {
    icon: "https://i.ibb.co/gMxRHN6q/327145644-5635979886510345-4210725703326957932-n.jpg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Downtown Lounge | Coffee Shop in L'Aouina & Bardo, Tunisia",
    description:
      "Welcome to Downtown Lounge - Your cozy coffee spot in L'Aouina and Bardo, Tunisia.",
    url: "https://downtown-lounge.kubemate.dev",
    siteName: "Downtown Lounge",
    images: [
      {
        url: "https://i.ibb.co/gMxRHN6q/327145644-5635979886510345-4210725703326957932-n.jpg",
        width: 512,
        height: 512,
      },
    ],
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
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
