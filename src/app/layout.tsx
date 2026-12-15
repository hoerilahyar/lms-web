import type { Metadata } from "next";
import { env } from "@/lib/config/env";
import "./globals.css";

export function generateMetadata(): Metadata {
  return {
    title: { default: env.APP_NAME, template: `%s | ${env.APP_NAME}` },
    description: "Learning management system",
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
