import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kuenda — O seu caminho começa aqui",
  description: "Aplicativo de mobilidade rápido, seguro e confiável.",
  applicationName: "Kuenda",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Kuenda",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0d12",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt" className={`${geistSans.variable} antialiased`}>
      <body className="min-h-svh bg-night text-white">{children}</body>
    </html>
  );
}
