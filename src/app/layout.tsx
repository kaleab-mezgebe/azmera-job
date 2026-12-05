import type { Metadata, Viewport } from "next";
import { BASE_PATH } from "@/lib/constants";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0A2540" },
    { media: "(prefers-color-scheme: dark)", color: "#F59E0B" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kaleab-mezgebe.github.io"),
  title: "Azmera Jobs – Your Trusted Partner in Jobs",
  description:
    "Ethiopia's premier employment marketplace. Connecting talent with opportunity. Find verified jobs in Addis Ababa, Hawassa, Dire Dawa and beyond.",
  keywords: ["Azmera Jobs", "Ethiopia jobs", "Addis Ababa careers", "Ethiopian employment", "ETB salary"],
  icons: { icon: `${BASE_PATH}/azmera-logo.png` },
  openGraph: {
    type: "website",
    siteName: "Azmera Jobs",
    title: "Azmera Jobs – Your Trusted Partner in Jobs",
    description:
      "Ethiopia's premier employment marketplace with verified ETB salaries, Chapa checkout, and multilingual access.",
    images: [`${BASE_PATH}/azmera-logo.png`],
  },
  twitter: {
    card: "summary",
    title: "Azmera Jobs – Your Trusted Partner in Jobs",
    description:
      "Verified vacancies across Ethiopia in English, Amharic, Afaan Oromo, and Tigrigna.",
    images: [`${BASE_PATH}/azmera-logo.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme - default to crisp professional light mode */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = localStorage.getItem('azm-theme');
                if (saved === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col theme-bg theme-text antialiased">
        {children}
      </body>
    </html>
  );
}
