import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "PixelCraft Studio",
  description: "Creative Design Agency Homepage",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}