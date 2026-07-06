import { Poppins } from "next/font/google";
import "./globals.css";

import Footer from "./compenents/Footer";
import Header from "./compenents/Header";
import NavBar from "./compenents/NavBar";


const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "TechStore – High-Tech & Innovation",
  description: "Découvrez les meilleurs produits technologiques au meilleur prix.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} flex flex-col min-h-screen`}>
        <NavBar/>
        <Header/>
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          {children}
        </main>
        <Footer/>
      </body>
    </html>
  );
}