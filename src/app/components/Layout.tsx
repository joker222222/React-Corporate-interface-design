import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Sidebar } from "./Sidebar";
import { Menu } from "lucide-react";

export function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on mobile when navigating
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300 font-sans relative">
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-zinc-900/50 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - responsive behavior */}
      <div 
        className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar onClose={() => setIsSidebarOpen(false)} />
      </div>

      <main className="flex-1 flex flex-col min-w-0 h-[100dvh] overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center h-16 px-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 z-30 flex-shrink-0">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus:outline-none"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="ml-3 font-semibold tracking-tight flex items-center text-lg">
            <span>Project</span>
            <span className="text-blue-500 ml-1">Support</span>
          </div>
        </div>

        {/* Content Area */}
        <div id="main-scroll-container" className="flex-1 overflow-y-auto w-full p-4 sm:p-6 lg:pl-0 lg:pt-8 lg:pb-0 lg:pr-8 scroll-smooth">
          <div className="w-full min-h-full flex flex-col">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
