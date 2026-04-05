"use client";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import Sidebar from "./Sidebar";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // 1. Identify Auth Pages (Login/Register) to hide the Navbar
  const isAuthPage = pathname.startsWith("/auth");

  // 2. Identify Internal Dashboard Pages
  const isInternalPage = [
    "/dashboard", 
    "/scheduler", 
    "/calendar", 
    "/config", 
    "/preferences", 
    "/logic"
  ].some(path => pathname.includes(path));

  // Determine if top Navbar should be shown (only on landing page)
  const showNavbar = !isInternalPage && !isAuthPage;

  return (
    <>
      {showNavbar && <Navbar />}
      
      <div className={`flex min-h-screen ${showNavbar ? "pt-20" : "pt-0"}`}>
        {/* Sidebar only appears for internal modules */}
        {isInternalPage && <Sidebar />}
        
        <main className={`flex-1 overflow-y-auto w-full ${isInternalPage ? "p-6" : ""}`}>
          {children}
        </main>
      </div>
    </>
  );
}