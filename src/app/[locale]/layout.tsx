import type { Metadata } from "next";
import { Inter, Inconsolata } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { preload } from "react-dom";
import { notFound } from "next/navigation";
import { getMessages, unstable_setRequestLocale } from "next-intl/server";
import { routing } from "@/routing";
import { SITE_URL } from "@/lib/seo";
import { LocaleSwitchProvider } from "@/providers/localeSwitchProvider";
import { FaviconSwitcher } from "@/components/faviconSwitcher";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-code",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: "/favicon-light.svg",
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  if (!routing.locales.includes(locale as "en" | "pt")) notFound();
  unstable_setRequestLocale(locale);
  const messages = await getMessages();
  // fundo do hero é o elemento do LCP e vem do CSS, então o browser o acha tarde
  preload("/backgrounds/pattern.svg", { as: "image", fetchPriority: "high" });

  return (
    <html
      className={`scroll-pt-24 scroll-smooth antialiased ${inconsolata.variable}`}
      lang={locale}
      suppressHydrationWarning
    >
      <body className={inter.className}>
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">
          <FaviconSwitcher />
          <LocaleSwitchProvider
            initialLocale={locale as "en" | "pt"}
            initialMessages={messages}
          >
            {children}
          </LocaleSwitchProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
