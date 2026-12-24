import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/plus-jakarta-sans/300.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aviral Srivastava | Legal Research, Litigation & Advocacy",
  description:
    "Personal legal portfolio of Aviral Srivastava, third-year B.A. LL.B. (sixth semester) student at IIMT University, Meerut. Legal research, trial chamber internships, moot court advocacy, and independent scholarship.",
  keywords: [
    "Aviral Srivastava",
    "B.A. LL.B.",
    "IIMT University Meerut",
    "Legal Research",
    "Litigation Intern",
    "Moot Court",
    "Legal Portfolio",
  ],
  authors: [{ name: "Aviral Srivastava" }],
  openGraph: {
    title: "Aviral Srivastava — The Law. The Research. The Argument.",
    description:
      "Third-year B.A. LL.B. student with hands-on trial chamber, law firm, and legal research experience across civil, criminal, commercial, family, and constitutional matters.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen antialiased selection:bg-[#C5A46D]/30">
        {children}
      </body>
    </html>
  );
}
