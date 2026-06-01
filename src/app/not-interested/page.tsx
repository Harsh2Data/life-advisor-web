"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowRight, Heart } from "lucide-react";

export default function NotInterestedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex flex-col">
      <div className="p-4 sm:p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-sky-600 w-fit">
          <Shield className="w-5 h-5" />
          <span className="text-sm">LifeAdvisor Careers</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg text-center"
        >
          <div className="text-6xl mb-6">🙏</div>

          <h1 className="text-3xl font-bold text-slate-800 mb-4">
            That&apos;s Completely Okay!
          </h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Thank you for taking the time to explore this opportunity. Life has its own timing — if you ever change your mind, we&apos;re always here.
          </p>

          <div className="bg-sky-50 border border-sky-100 rounded-3xl p-6 mb-8">
            <div className="flex items-center justify-center gap-2 text-sky-700 font-semibold mb-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              Keep this in mind
            </div>
            <p className="text-slate-600 text-sm">
              Thousands of people who were unsure at first are now earning ₹50,000–₹2,00,000 per month as Life Advisors. Whenever you&apos;re ready, the opportunity is here for you.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/test"
              className="inline-flex items-center justify-center gap-2 bg-sky-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-sky-700 transition-all"
            >
              Retake the Test
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 border-2 border-slate-200 text-slate-700 px-8 py-3 rounded-full font-semibold hover:border-slate-300 transition-all"
            >
              Back to Homepage
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
