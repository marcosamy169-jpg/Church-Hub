import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Cross, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/contexts/AdminContext";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAdmin, toggleAdmin } = useAdmin();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/livestream", label: "Live Stream" },
    { href: "/readings", label: "Daily Readings" },
    { href: "/synaxarium", label: "Synaxarium" },
    { href: "/media", label: "Media" },
    { href: "/library", label: "Library" },
    { href: "/events", label: "Events" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header
        className={cn(
          "fixed top-0 w-full z-40 transition-all duration-500",
          isScrolled 
            ? "bg-secondary/95 backdrop-blur-md shadow-lg py-3" 
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-secondary group-hover:scale-105 transition-transform shadow-lg shadow-primary/20">
                <Cross className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-serif font-bold text-white tracking-wide">
                  Holy Trinity
                </h1>
                <p className="text-xs text-primary/90 font-medium uppercase tracking-widest hidden sm:block">
                  Orthodox Church
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-1">
              {navLinks.map((link) => {
                const isActive = location === link.href || (link.href !== "/" && location.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                      isActive 
                        ? "bg-primary text-secondary shadow-md" 
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className={cn(
          "md:hidden absolute top-full left-0 w-full bg-secondary/95 backdrop-blur-xl shadow-xl overflow-hidden transition-all duration-300 ease-in-out",
          mobileMenuOpen ? "max-h-96 border-b border-white/10" : "max-h-0"
        )}>
          <div className="px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = location === link.href || (link.href !== "/" && location.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 rounded-xl text-base font-medium transition-all",
                    isActive 
                      ? "bg-primary text-secondary" 
                      : "text-white hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-secondary text-white/80 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Cross className="h-8 w-8 text-primary" />
            <div>
              <h2 className="text-xl font-serif font-bold text-white">Holy Trinity</h2>
              <p className="text-sm text-primary">Orthodox Church</p>
            </div>
          </div>
          
          <div className="text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Holy Trinity Orthodox Church.</p>
            <p className="mt-1">All rights reserved.</p>
          </div>

          <button 
            onClick={toggleAdmin}
            className={cn(
              "flex items-center gap-2 text-xs px-3 py-1.5 rounded-full transition-colors",
              isAdmin ? "bg-red-500/20 text-red-400" : "text-white/20 hover:text-white/50"
            )}
          >
            <ShieldAlert className="h-3 w-3" />
            {isAdmin ? "Admin Mode ON" : "Admin Mode OFF"}
          </button>
        </div>
      </footer>
    </div>
  );
}
