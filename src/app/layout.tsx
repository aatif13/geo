import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar, Header } from "@/components/layout-shell";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { MapProvider } from "@/components/maps/MapProvider";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Geo-Sentinel | Disaster Response Orchestrator",
  description: "Real-time AI-powered disaster response coordination.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased text-foreground selection:bg-destructive/20 selection:text-destructive",
          inter.variable,
          robotoMono.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <MapProvider>
            <div className="h-full relative">
              <div className="hidden h-full md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-[80] bg-gray-900">
                <Sidebar />
              </div>
              <main className="md:pl-72 h-full">
                <Header />
                <div className="h-[calc(100vh-4rem)]">
                  {children}
                </div>
              </main>
            </div>
          </MapProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
