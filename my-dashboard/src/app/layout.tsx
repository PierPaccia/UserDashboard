import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: { default: "MyShop", template: "%s • MyShop" },
  description: "E-commerce di esempio con Next.js",
  metadataBase: new URL("https://www.myshop.example"),
  alternates: { canonical: "https://www.myshop.example" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "MyShop",
    description: "E-commerce di esempio con Next.js",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" suppressHydrationWarning>
      <body className="text-zinc-900 dark:text-white">
        <header role="banner">
          <Navbar />
        </header>
        <main id="main" role="main">
          {children}
        </main>
        <footer role="contentinfo" className="mt-16 border-t">
          <Footer />
        </footer>
      </body>
    </html>
  );
}
