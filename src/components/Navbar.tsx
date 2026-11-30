"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import MenuIcon from "@mui/icons-material/Menu";
import Close from "@mui/icons-material/Close";
import { navLinks } from "@/data/site";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [hash, setHash] = useState("");
  const pathname = usePathname();
  const menuLinks = navLinks.filter((link) => link.href !== "/");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/#selected-work") return pathname === "/" && hash === "#selected-work";
    return pathname === href;
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: "#ffffff",
        borderBottom: isScrolled ? "1px solid #e4e8f0" : "1px solid transparent",
        boxShadow: isScrolled ? "0 2px 16px rgba(13,19,33,0.07)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0 rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt=""
              className="w-9 h-9 rounded-lg object-cover"
              style={{ boxShadow: "0 2px 8px rgba(59,91,219,0.3)" }}
            />
            <span className="font-bold text-sm leading-tight" style={{ color: "#0d1321", letterSpacing: "-0.02em" }}>
              Mastermind
              <span
                className="block text-xs"
                style={{
                  background: "linear-gradient(135deg, #3b5bdb, #7048e8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                InnovateSphere
              </span>
            </span>
          </Link>

          <div className="hidden xl:flex items-center gap-0.5">
            {menuLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active ? "bg-[#eef1fd] text-[#3b5bdb]" : "text-[#4a5568] hover:bg-[#f1f3f8] hover:text-[#0d1321]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden xl:flex items-center">
            <Link href="/contact" className="btn-primary text-sm py-2 px-4">
              Start a project
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileOpen((open) => !open)}
            className="xl:hidden inline-flex items-center justify-center min-h-11 min-w-11 rounded-lg text-[#4a5568] hover:bg-[#f1f3f8]"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          >
            {isMobileOpen ? <Close sx={{ fontSize: 20 }} /> : <MenuIcon sx={{ fontSize: 20 }} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden overflow-hidden"
            style={{ background: "#ffffff", borderTop: "1px solid #e4e8f0" }}
          >
            <div className="px-4 py-4 space-y-1">
              {menuLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`block min-h-11 px-4 py-3 rounded-lg text-sm font-medium ${
                      active ? "bg-[#eef1fd] text-[#3b5bdb]" : "text-[#4a5568]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <Link href="/contact" className="btn-primary w-full justify-center text-sm">
                  Start a project
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
