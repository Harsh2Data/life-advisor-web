"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Users, TrendingUp } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-white to-indigo-50 pt-16">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-100/30 rounded-full blur-2xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 text-sm font-medium px-4 py-2 rounded-full mb-6"
            >
              <Star className="w-4 h-4 fill-sky-500 text-sky-500" />
              India&apos;s Fastest Growing Career Opportunity
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Build a Career That{" "}
              <span className="text-sky-600">Protects Lives</span> and Creates{" "}
              <span className="text-emerald-600">Financial Freedom</span>
            </h1>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Become a Life Advisor — enjoy unlimited income potential, flexible working hours, leadership growth, and the deep satisfaction of helping families secure their financial future.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href="/test"
                className="inline-flex items-center justify-center gap-2 bg-sky-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-sky-700 transition-all hover:shadow-lg hover:shadow-sky-200 hover:-translate-y-0.5 transform"
              >
                Start Your Career Journey
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/#how-it-works"
                className="inline-flex items-center justify-center gap-2 border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-sky-600 hover:text-sky-600 transition-all"
              >
                How It Works
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              {[
                { icon: Users, value: "10,000+", label: "Active Advisors" },
                { icon: TrendingUp, value: "₹50K+", label: "Avg Monthly Income" },
                { icon: Star, value: "4.9★", label: "Advisor Rating" },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{value}</div>
                    <div className="text-xs text-slate-500">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            {/* Floating cards illustration */}
            <div className="relative h-[480px]">
              {/* Main illustration card */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 left-1/2 -translate-x-1/2 w-72 bg-white rounded-3xl shadow-2xl p-6 text-center"
              >
                <div className="w-24 h-24 bg-sky-100 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl">
                  🛡️
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-1">Life Advisor</h3>
                <p className="text-slate-500 text-sm mb-3">Protecting Families Daily</p>
                <div className="bg-emerald-50 text-emerald-700 text-sm font-semibold px-4 py-2 rounded-full inline-block">
                  ₹1.2L earned this month
                </div>
              </motion.div>

              {/* Floating badge 1 */}
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-4 right-4 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3"
              >
                <span className="text-2xl">🏆</span>
                <div>
                  <div className="text-xs font-bold text-slate-800">Top Performer</div>
                  <div className="text-xs text-slate-500">This Quarter</div>
                </div>
              </motion.div>

              {/* Floating badge 2 */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, -2, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-24 left-4 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3"
              >
                <span className="text-2xl">💰</span>
                <div>
                  <div className="text-xs font-bold text-slate-800">Unlimited Income</div>
                  <div className="text-xs text-slate-500">No ceiling on earnings</div>
                </div>
              </motion.div>

              {/* Floating badge 3 */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-8 right-8 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3"
              >
                <span className="text-2xl">🕐</span>
                <div>
                  <div className="text-xs font-bold text-slate-800">Flexible Hours</div>
                  <div className="text-xs text-slate-500">Work on your schedule</div>
                </div>
              </motion.div>

              {/* Floating badge 4 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute top-48 left-0 bg-sky-600 text-white rounded-2xl shadow-lg p-4"
              >
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-xs font-bold">Goal Oriented</div>
                <div className="text-xs opacity-80">Career Growth Path</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
