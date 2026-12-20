import type { Metadata } from "next";
import { DM_Sans, Black_Ops_One } from "next/font/google";
import localFont from "next/font/local"
import Header from "@/components/common/header";
import Cursor from "@/components/common/cursor";
import CursorTrail from "@/components/common/cursor-trail";
import Footer from "@/components/common/footer";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const blackOpsOne = Black_Ops_One({
  variable: "--font-black-ops-one",
  weight: ["400"]
});

const suisseIntlRegular = localFont({
  src: "../fonts/SuisseIntl-Regular.ttf",
  variable: "--font-suisse",
});

const IvyOraRegular = localFont({
  src: "../fonts/Ivy-Ora.otf",
  variable: "--font-ivyora",
});

export const metadata: Metadata = {
  title: "Arch - Arquitetura",
  description: "Site esboçado para uma empresa consolidada no ramo de Arquitetura e Design de Interiores, que modela e constrói casas/apartamentos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} ${blackOpsOne.variable} ${suisseIntlRegular.variable} ${IvyOraRegular.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <Cursor />
        <CursorTrail />
        {children}
        <Footer />
      </body>
    </html>
  );
};
