import type { Metadata } from "next";
import { Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mount Litera Zee School, Barh | CBSE Affiliated School | Nursery to Class XII",
  description:
    "Mount Litera Zee School, Barh is a leading CBSE affiliated school offering quality education from Nursery to Class XII. Admissions open for 2025-26. Smart classrooms, experienced teachers, and holistic development.",
  keywords: [
    "Mount Litera Zee School",
    "Barh school",
    "CBSE school Barh",
    "best school in Barh",
    "admission open Barh",
    "school near me Patna",
  ],
  openGraph: {
    title: "Mount Litera Zee School, Barh | CBSE Affiliated",
    description:
      "Leading CBSE school in Barh offering holistic education from Nursery to Class XII. Admissions open 2025-26.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem('site-theme')==='bold')document.documentElement.setAttribute('data-theme','bold')}catch(e){}` }} />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-100 focus:bg-primary-500 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold focus:shadow-lg"
          >
            Skip to main content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
