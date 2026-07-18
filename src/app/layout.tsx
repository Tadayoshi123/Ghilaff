import type { Metadata } from "next";
import { DM_Sans, Fraunces, Noto_Sans_Arabic } from "next/font/google";
import { CartProvider } from "@/components/cart-provider";
import { ConditionalStoreChrome } from "@/components/conditional-store-chrome";
import { Providers } from "@/components/providers";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const arabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Ghilaff غلاف — E-commerce Algérie",
    template: "%s | Ghilaff",
  },
  description:
    "Ghilaff — boutique en ligne livrée dans les 69 wilayas d'Algérie. Paiement à la livraison (COD).",
  icons: {
    icon: "/logo-ghilaf.png",
    apple: "/logo-ghilaf.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${body.variable} ${arabic.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col antialiased">
        <Providers>
          <CartProvider>
            <ConditionalStoreChrome>{children}</ConditionalStoreChrome>
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
