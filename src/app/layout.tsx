import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Benedict Archimedes — Aspiring Full-Stack Developer",
  description:
    "The portfolio of Benedict Archimedes, an HND Computer Science student at Accra Technical University building toward a career in software development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
