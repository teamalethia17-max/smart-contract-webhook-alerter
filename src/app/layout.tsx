import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sentinel — Smart Contract Webhook & Settlement Alerting",
  description:
    "Real-time smart contract monitoring, webhook ingestion, and intelligent settlement alerts for DeFi protocols and on-chain applications.",
  keywords: [
    "smart contract",
    "webhook",
    "settlement",
    "alerting",
    "DeFi",
    "blockchain",
    "ethereum",
    "monitoring",
  ],
  openGraph: {
    title: "Sentinel — Smart Contract Webhook & Settlement Alerting",
    description:
      "Never miss a settlement. Real-time webhooks and intelligent alerts for your smart contracts.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased bg-gray-950 text-gray-100">
        {children}
      </body>
    </html>
  );
}
