"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-sky-600">
            <Shield className="w-6 h-6" />
            <span>LifeAdvisor Careers</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-slate-600 hover:text-sky-600 transition-colors text-sm font-medium">
              Benefits
            </Link>
            <Link href="/#how-it-works" className="text-slate-600 hover:text-sky-600 transition-colors text-sm font-medium">
              How It Works
            </Link>
            <Link href="/#testimonials" className="text-slate-600 hover:text-sky-600 transition-colors text-sm font-medium">
              Success Stories
            </Link>
            <Link
              href="/test"
              className="bg-sky-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-sky-700 transition-colors"
            >
              Start Career Test
            </Link>
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100"
          >
            <div className="px-4 py-4 space-y-3">
              <Link href="/#features" className="block text-slate-600 hover:text-sky-600 py-2" onClick={() => setOpen(false)}>Benefits</Link>
              <Link href="/#how-it-works" className="block text-slate-600 hover:text-sky-600 py-2" onClick={() => setOpen(false)}>How It Works</Link>
              <Link href="/#testimonials" className="block text-slate-600 hover:text-sky-600 py-2" onClick={() => setOpen(false)}>Success Stories</Link>
              <Link href="/test" className="block bg-sky-600 text-white text-center px-5 py-2 rounded-full font-semibold" onClick={() => setOpen(false)}>
                Start Career Test
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
