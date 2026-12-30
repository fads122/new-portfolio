import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./blueprint-background.css";
import "./site-intro.css";
import "./combined-intro.css";
import { introInitScript } from "@/components/ui/intro-script";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { profile } from "@/data/portfolio";

const display = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.hero.intro,
  keywords: [
    "Christian Montesor",
    "Full Stack Software Engineer",
    "Next.js",
    "Angular",
    "TypeScript",
    "Supabase",
    "Philippines",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  icons: {
    icon: [
      {
        url: "/brand/icon-light.png",
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/brand/icon-dark.png",
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      {
        url: "/brand/icon-light-180.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description: profile.hero.tagline + " " + profile.hero.intro,
    type: "website",
    locale: "en_US",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.title}`,
    description: profile.hero.intro,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F9FB" },
    { media: "(prefers-color-scheme: dark)", color: "#090D16" },
  ],
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (t === 'light') {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}

  // Keep the favicon aligned with the site's selected theme.
  try {
    var syncFavicon = function() {
      var dark = document.documentElement.classList.contains('dark');
      var links = document.querySelectorAll('link[rel="icon"]');
      for (var i = 0; i < links.length; i++) {
        var link = links[i];
        var href = link.getAttribute('href');
        var isDark = href === '/brand/icon-dark.png';
        var isLight = href === '/brand/icon-light.png';
        if (!isDark && !isLight) continue;
        var active = isDark ? dark : !dark;
        var media = active ? 'all' : 'not all';
        if (link.getAttribute('media') !== media) link.setAttribute('media', media);
      }
    };
    syncFavicon();
    if (window.MutationObserver) {
      var observer = new MutationObserver(syncFavicon);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      observer.observe(document.head || document.documentElement, {
        childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'media']
      });
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
