import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Organic121 | Engineering a Cleaner Future",
  description:
    "Environmental solutions for India and the world: water and wastewater, waste-to-energy, odour management, air emissions and climate resilience. Consultancy, technology supply, EPC and O&M.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Organic121 | Engineering a Cleaner Future",
    description: "Biotechnology, engineered treatment systems and automation for water, waste, energy and climate.",
    images: ["/images/logo.png"],
  },
};
export const viewport: Viewport = { themeColor: "#0d3b1e", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
