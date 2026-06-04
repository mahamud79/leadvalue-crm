"use client"

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Sidebar } from "@/components/sidebar";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const isLoginPage = pathname === '/login';

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session && pathname !== '/login') {
        router.push('/login');
      } else {
        setIsAuthenticated(true);
      }
    };

    checkAuth();

    // Listen for login/logout events
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session && pathname !== '/login') {
        router.push('/login');
      } else if (session && pathname === '/login') {
        router.push('/');
      }
    });

    return () => subscription.unsubscribe();
  }, [pathname, router]);

  // Prevent flashing a blank screen while checking authentication
  if (isAuthenticated === null) {
    return (
      <html lang="en">
        <body className="antialiased bg-slate-50 min-h-screen flex items-center justify-center font-sans">
          <div className="animate-pulse text-slate-400 font-medium">Loading workspace...</div>
        </body>
      </html>
    );
  }

  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 min-h-screen text-slate-900 font-sans">
        {isLoginPage ? (
          /* Render ONLY the login page without the sidebar */
          children
        ) : (
          /* Render the Dashboard with the Sidebar */
          <div className="flex">
            <Sidebar />
            <div className="flex-1 pl-64">
              {children}
            </div>
          </div>
        )}
      </body>
    </html>
  );
}