"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Handshake, Shield, ArrowRight } from "lucide-react";

const impacts = [
  {
    icon: Handshake,
    title: "Long-Term Relationships",
    description:
      "Life Advisors build genuine, lasting bonds with their clients and their families — often spanning generations. You become a trusted financial guardian, not just a salesperson.",
    color: "text-sky-600",
    bg: "bg-sky-50",
  },
  {
    icon: Shield,
    title: "Protecting Families Financially",
    description:
      "Every policy you place is a real safety net for a real family. When the unexpected happens, your work ensures that children can still study and families can stay afloat.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Heart,
    title: "A Meaningful, Respected Role",
    description:
      "Life Advisors are among the most respected professionals in their communities. Your work is not transactional — it is transformational, leaving a legacy that outlasts any job.",
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
];

export default function CareerImpact() {
  return (
    <section className="py-14 sm:py-24 bg-gradient-to-br from-slate-900 to-sky-950 text-white overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block bg-white/10 text-sky-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Career Impact
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
            Why This Career Truly Matters
          </h2>
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto">
            Beyond income — this is a career that lets you make a difference every single day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 mb-10 sm:mb-16">
          {impacts.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all"
              >
                <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-300 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-sky-600 to-indigo-600 rounded-2xl sm:rounded-3xl p-7 sm:p-10 text-center"
        >
          <h3 className="text-xl sm:text-3xl font-bold text-white mb-3">
            Ready to Start Your Journey?
          </h3>
          <p className="text-sky-100 text-sm sm:text-lg mb-6 sm:mb-8">
            Take our 3-minute suitability test and find out if this career is right for you.
          </p>
          <Link
            href="/test"
            className="inline-flex items-center gap-2 bg-white text-sky-700 font-bold px-10 py-4 rounded-full hover:bg-sky-50 transition-all text-lg hover:shadow-xl"
          >
            Take the Career Test
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
