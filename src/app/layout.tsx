import { Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/theme-provider";
import { NotificationProvider } from "@/lib/notification-context";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Nexora Campus - AI-Powered University Platform",
  description: "The AI-Powered University Operating System for modern African universities. Connect, learn, and thrive with AI-driven education tools, marketplace, and real-time collaboration.",
  keywords: ["university", "education", "AI", "marketplace", "campus", "students", "Africa", "learning"],
  authors: [{ name: "Nexora Campus Team" }],
  creator: "Nexora Campus",
  publisher: "Nexora Campus",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://nexoracampus.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nexora Campus - AI-Powered University Platform",
    description: "The AI-Powered University Operating System for modern African universities. Connect, learn, and thrive with AI-driven education tools.",
    url: "https://nexoracampus.com",
    siteName: "Nexora Campus",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nexora Campus - AI-Powered University Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexora Campus - AI-Powered University Platform",
    description: "The AI-Powered University Operating System for modern African universities.",
    images: ["/og-image.png"],
    creator: "@nexoracampus",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-950 text-slate-100">
        <NotificationProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}
