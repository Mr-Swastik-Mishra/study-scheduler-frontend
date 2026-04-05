"use client"; // Required to use usePathname
import { usePathname } from "next/navigation";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/layout/Navbar"; 
import Sidebar from "../components/layout/Sidebar"; 

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Define which paths should NOT show the top Navbar
  // Typically, we hide it on dashboard, scheduler, calendar, config, and preferences
  const isInternalPage = pathname.includes("/dashboard") || 
                         pathname.includes("/scheduler") || 
                         pathname.includes("/calendar") || 
                         pathname.includes("/config") || 
                         pathname.includes("/preferences");

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${mono.variable} font-sans antialiased bg-white text-slate-900`}>
        
        {/* Only show Navbar if we are NOT on an internal dashboard page */}
        {!isInternalPage && <Navbar />}
        
        <div className={`flex min-h-screen ${!isInternalPage ? "pt-20" : ""}`}> 
          {/* Only show Sidebar if we ARE on an internal page */}
          {isInternalPage && <Sidebar />}

          <main className="flex-1 overflow-y-auto bg-white p-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
