import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import { FavoritesProvider } from "./context/FavoritesContext";

export const metadata: Metadata = {
  title: "Foodly — Learn Next.js by building a food delivery app",
  description:
    "A complete, annotated Next.js project: routing, layouts, server & client components, context, persistence, API routes, and more.",
};

// CONCEPT: Stacking multiple providers
// Order matters only if one provider depends on another (none do here).
// Each provider wraps everything below it, so any page/component can call
// useCart(), useToast(), or useFavorites() without prop-drilling.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ToastProvider>
          <FavoritesProvider>
            <CartProvider>
              <Navbar />
              <main className="min-h-[60vh]">{children}</main>
              <Footer />
            </CartProvider>
          </FavoritesProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
