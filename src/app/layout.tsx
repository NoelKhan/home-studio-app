import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Home Studio Photography Guide | Canon 550D",
  description: "Complete guide for Canon 550D home studio setup with apartment space constraints. Includes equipment assessment, lighting setups, poses, backgrounds, and portfolio shoot planning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="pt-16">
        <ThemeProvider>
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
