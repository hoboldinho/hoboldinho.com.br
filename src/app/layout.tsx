import type { Metadata, Viewport } from "next";

import { profile } from "@/content/profile";

import "./globals.css";

const siteUrl = "https://hoboldinho.com.br";
const title = `${profile.displayName} — ${profile.role}`;
const description =
  "Site pessoal de Gabriel Hobold, desenvolvedor Full Stack e especialista em integrações. Mais de 6 anos de experiência e mais de 90 projetos entregues em produção.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: profile.displayName,
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
