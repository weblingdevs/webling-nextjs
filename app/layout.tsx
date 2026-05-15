import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Okonkwo Chijioke Peter — IT Specialist",
  description: "Information Technology Specialist based in Port Harcourt, Nigeria. Expert in Microsoft 365, System Administration, Network Infrastructure, and End User Support.",
  keywords: ["IT Specialist Nigeria", "Microsoft 365 Expert", "System Administrator Port Harcourt"],
  authors: [{ name: "Okonkwo Chijioke Peter" }],
  openGraph: {
    title: "Okonkwo Chijioke Peter — IT Specialist",
    description: "Information Technology Specialist based in Port Harcourt, Nigeria.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
