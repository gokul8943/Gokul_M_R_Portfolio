import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// Ignore missing type declarations for CSS side-effect import
// TypeScript may complain "Cannot find module or type declarations for side-effect import"
// when importing CSS. Use a ts-ignore here to suppress that error.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignorete
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gokul M R",
  description: "We Will Code, We Will Rock You!",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
