import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Figma Dashboard",
  description: "View and manage your Figma projects and files",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
