import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finora - Personal Finance",
  description: "Aplikasi pencatatan keuangan pribadi modern",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
