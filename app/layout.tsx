import type { Metadata } from "next";
import { Header, Footer } from "./components";
import "./globals.css";

export const metadata: Metadata = {
  title: "Artillimite Portrait Studio | Pasay City",
  description: "Studio photography for milestones, birthdays, family portraits, product shoots, and more. Message Artillimite to inquire and book.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header /><main>{children}</main><Footer /></body></html>;
}
