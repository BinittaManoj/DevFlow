import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider, UserButton } from "@clerk/nextjs";
import { SidebarNav } from "@/components/sidebar-nav";
import { ThemeToggle } from "@/components/kanban/theme-toggle";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevFlow - Kanban Workspace",
  description: "A high-performance project management dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.className} bg-white antialiased text-neutral-900 transition-colors duration-200`}>
          <div className="flex min-h-screen w-full bg-white dark:bg-neutral-950 transition-colors duration-200">
            
            {/* Left Sidebar Layout */}
            <aside className="fixed inset-y-0 left-0 w-64 border-r border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 p-6 hidden md:block">
              <div className="flex h-8 items-center px-2 font-bold text-neutral-900 dark:text-neutral-50 text-lg tracking-tight mb-8">
                🚀 DevFlow
              </div>
              <SidebarNav />
            </aside>

            {/* Main Application Area */}
            <div className="flex flex-col flex-1 md:pl-64">
              <header className="flex h-14 items-center border-b border-neutral-200 dark:border-neutral-800 px-6 bg-white dark:bg-neutral-950 justify-between sticky top-0 z-50">
                <div className="text-sm text-neutral-400 font-medium">Search Workspace...</div>
                <div className="flex items-center gap-4">
                  <ThemeToggle />
                  <UserButton />
                </div>
              </header>
              <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto bg-white dark:bg-neutral-950">
                {children}
              </main>
            </div>

          </div>
        </body>
      </html>
    </ClerkProvider>
  );
}