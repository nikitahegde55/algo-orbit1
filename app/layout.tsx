"use client";
import "./globals.css";
import Link from "next/link";
import React, { useState } from "react";
import { Inter } from "next/font/google";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  ArrowUp,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-white`}>
        {/* NAVIGATION */}
        <nav className="fixed top-0 w-full z-[150] px-4 md:px-6 py-4 md:py-6">
          <div className="max-w-[1200px] mx-auto flex justify-between items-center px-6 md:px-10 py-4 bg-white/70 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl relative">
            {/* LOGO */}
            <Link href="/" className="flex items-center gap-3 z-[160]">
              <div className="w-8 h-8">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2L2 22H6.5L12 9L17.5 22H22L12 2Z"
                    fill="#0f172a"
                  />
                  <path d="M12 11L10 16H14L12 11Z" fill="#0f172a" />
                </svg>
              </div>
              <span className="text-lg md:text-xl font-black text-slate-900 uppercase">
                ALGO <span className="text-blue-600">ORBIT</span>
              </span>
            </Link>

            {/* DESKTOP LINKS */}
            <div className="hidden md:flex items-center gap-8 lg:gap-12 font-black text-[10px] text-slate-500 uppercase tracking-[0.25em]">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                HOME
              </Link>
              <Link
                href="/about"
                className="hover:text-blue-600 transition-colors"
              >
                ABOUT
              </Link>
              <Link
                href="/services"
                className="hover:text-blue-600 transition-colors"
              >
                SERVICES
              </Link>
              <Link
                href="/contact"
                className="hover:text-blue-600 transition-colors"
              >
                CONTACT
              </Link>
            </div>

            {/* ACTION BUTTON (Desktop) */}
            <button className="hidden lg:block bg-slate-950 text-white px-6 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all">
              Get Started
            </button>

            {/* MOBILE MENU TOGGLE */}
            <button
              className="md:hidden p-2 text-slate-900 z-[160]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* MOBILE OVERLAY MENU */}
            <div
              className={`fixed inset-0 bg-white z-[155] flex flex-col items-center justify-center gap-8 transition-transform duration-500 ${isMenuOpen ? "translate-y-0" : "-translate-y-full"} md:hidden`}
            >
              {["HOME", "ABOUT", "SERVICES", "CONTACT"].map((item) => (
                <Link
                  key={item}
                  href={item === "HOME" ? "/" : `/${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-black tracking-widest text-slate-900 hover:text-blue-600 transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <main className="min-h-screen pt-24">{children}</main>

        {/* FOOTER */}
        <footer className="bg-slate-950 pt-16 md:pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-tech-mesh opacity-10" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
              <div className="space-y-6 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2L2 22H6.5L12 9L17.5 22H22L12 2Z"
                      fill="white"
                    />
                  </svg>
                  <span className="text-xl font-black text-white uppercase tracking-tighter">
                    ALGO <span className="text-blue-500">ORBIT</span>
                  </span>
                </div>
                <p className="text-slate-400 text-sm">
                  Building AI-driven ecosystems and industry-ready talent.
                </p>
                <div className="flex justify-center md:justify-start gap-4">
                  {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">
                  Navigation
                </h4>
                <ul className="space-y-4">
                  {["Home", "About Us", "Services", "Contact"].map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-slate-400 text-sm hover:text-blue-400 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">
                  Get In Touch
                </h4>
                <ul className="space-y-6">
                  <li className="flex gap-4 justify-center md:justify-start items-start text-slate-400 text-sm">
                    <MapPin className="text-blue-500 shrink-0" size={18} />{" "}
                    Karkala, Karnataka
                  </li>
                  <li className="flex gap-4 justify-center md:justify-start items-center text-slate-400 text-sm">
                    <Mail className="text-blue-500 shrink-0" size={18} />{" "}
                    nishankamath@gmail.com
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center md:justify-start">
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="bg-blue-600 text-white p-4 rounded-xl hover:bg-white hover:text-blue-600 transition-all flex items-center gap-2 font-bold text-xs uppercase"
                >
                  Back to Top <ArrowUp size={16} />
                </button>
              </div>
            </div>
            <div className="pt-8 border-t border-white/5 text-center">
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                © 2026 AlgoOrbit Innovations. All Rights Reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
