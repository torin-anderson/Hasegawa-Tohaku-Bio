import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hasegawa Tōhaku",
  description: "A minimalist interactive biography experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}