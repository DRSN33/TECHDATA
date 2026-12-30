import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "TECHDATA | WarsztatTech", description: "Biblioteka procedur i danych technicznych warsztatu" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pl"><body>{children}</body></html>; }
