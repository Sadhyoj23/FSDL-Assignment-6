import { Link, useRoute } from "wouter";
import { Car, Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHome] = useRoute("/");
  const [isCatalog] = useRoute("/catalog");
  const [isAdmin] = useRoute("/admin");

  const navLinks = [
    { href: "/", label: "Home", active: isHome },
    { href: "/catalog", label: "Inventory", active: isCatalog },
    { href: "/admin", label: "Admin Portal", active: isAdmin },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-3 group hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow">
              <Car className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-2xl tracking-wide">
              Apex<span className="text-primary">Auto</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors hover:text-primary ${
                  link.active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href="/catalog" 
              className="px-6 py-2.5 rounded-full font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all hover:scale-105 active:scale-95"
            >
              Find a Vehicle
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-white"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full bg-card border-b border-border shadow-2xl p-4 md:hidden"
          >
            <div className="flex justify-between items-center mb-6 px-2">
              <span className="font-display font-bold text-xl">Menu</span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-muted-foreground hover:text-white bg-white/5 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`p-4 rounded-xl font-medium transition-colors ${
                    link.active 
                      ? "bg-primary/10 text-primary" 
                      : "hover:bg-white/5 text-muted-foreground hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
