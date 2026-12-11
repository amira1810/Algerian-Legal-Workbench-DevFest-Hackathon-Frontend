import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cairo } from "next/font/google";
import { LangProvider } from "@/i18n/LangProvider";
import "./globals.css";

// Police française
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// Police arabe
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sanad · سند",
  description: "Assistant juridique pour le droit algérien, basé sur le Journal officiel.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // lang et dir sont changés par LangProvider quand on clique sur AR / FR
    <html
      lang="fr"
      dir="ltr"
      suppressHydrationWarning
      className={`${jakarta.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
