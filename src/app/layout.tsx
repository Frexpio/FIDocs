import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://frexpio.vercel.app"),
  title: {
    default: "Frex Injector",
    template: "%s | Frex Injector",
  },
  description: "Modern Yggdrasil authentication for Minecraft servers.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
