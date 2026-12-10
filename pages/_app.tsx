import type { AppProps } from "next/app";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { NuqsAdapter } from "nuqs/adapters/next/pages";

import { fontSans, fontMono } from "@/config/fonts";

import "@/styles/globals.css";
import { Toaster } from "sonner";
import { AccessGate } from "@/components/AccessGate";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light">
      <AccessGate>
        <NuqsAdapter>
          <Component {...pageProps} />
        </NuqsAdapter>
        <Toaster richColors />
      </AccessGate>
    </NextThemesProvider>
  );
}

export const fonts = {
  sans: fontSans.style.fontFamily,
  mono: fontMono.style.fontFamily,
};
