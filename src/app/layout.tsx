import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TaktikPro: Sports Team Management Platform",
    template: "%s | TaktikPro",
  },
  // Name and status bar used when the site is added to an iPhone or iPad home screen.
  appleWebApp: {
    title: "TaktikPro",
    statusBarStyle: "default",
  },
  description:
    "Manage your team, organize training, prepare matches, and build sharper tactics across Football 11v11, Mini Soccer 7v7 & 8v8, Futsal 5v5, and Basketball 5v5.",
};

const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('taktikpro-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
    var lang = localStorage.getItem('taktikpro-lang');
    document.documentElement.lang = (lang === 'en' || lang === 'id') ? lang : 'id';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${ibmPlexSans.variable} ${archivo.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-canvas text-ink font-sans antialiased flex flex-col">
        <LanguageProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
