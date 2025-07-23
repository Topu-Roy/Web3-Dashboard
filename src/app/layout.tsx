import "@/styles/globals.css";
import { ThemeProvider } from "@/theme/theme-provider";
import { ThirdwebProvider } from "@/thirdweb/thirdwebProvider";
import { type Metadata } from "next";
import { Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Web3 - Dashboard",
  description: "Manage your crypto asset in one place",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <ThirdwebProvider>
            <Navbar />
            {children}
            <Toaster />
          </ThirdwebProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
