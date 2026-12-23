import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./src/components/Navbar";
import Footer from "./src/components/Footer";
import { CartProvider } from "./src/context/cartcontext";

export const metadata: Metadata = {
  title: "FarmConnect Gambia",
  description: "Connecting local smallholder farmers directly to buyers across The Gambia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-slate-900">
        <CartProvider>
          <Navbar />
          <main className="flex-grow pt-16">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}