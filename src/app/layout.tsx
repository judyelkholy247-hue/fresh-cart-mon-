import "./globals.css";
import { Inter } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Navbar from "./_component/Navbar/Navbar";
import { Toaster } from "@/components/ui/sonner";
import MySessionProvider from "@/MySessionProvider/MySessionProvider";

import { CartContextProvider } from "@/context/CartContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Freshcart",
  description: "Freshcart app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MySessionProvider>
        
          <CartContextProvider>
            <Navbar />
            {children}
            <Toaster />
          </CartContextProvider>
        </MySessionProvider>
      </body>
    </html>
  );
}