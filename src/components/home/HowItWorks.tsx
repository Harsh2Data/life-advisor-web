"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ClipboardList, FlaskConical, Video, GraduationCap, Rocket, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Register Your Interest",
    description: "Fill in basic details to express your interest. Takes just 2 minutes.",
    color: "bg-sky-500",
    light: "bg-sky-50 text-sky-600",
  },
  {
    icon: FlaskConical,
    step: "02",
    title: "Take the Suitability Test",
    description: "Complete our quick career aptitude quiz to see if you're a great fit.",
    color: "bg-violet-500",
    light: "bg-violet-50 text-violet-600",
  },
  {
    icon: Video,
    step: "03",
    title: "Attend Guidance Session",
    description: "Join a free 1-on-1 video call with a senior advisor to learn more.",
    color: "bg-emerald-500",
    light: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: GraduationCap,
    step: "04",
    title: "Complete Onboarding & Training",
    description: "Get certified and receive full training — no prior experience needed.",
    color: "bg-amber-500",
    light: "bg-amber-50 text-amber-600",
  },
  {
    icon: Rocket,
    step: "05",
    title: "Launch Your Career",
    description: "Start building your advisory career and growing your income from day one.",
    color: "bg-rose-500",
    light: "bg-rose-50 text-rose-600",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-14 sm:py-24 bg-gradient-to-br from-slate-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block bg-sky-100 text-sky-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            The Process
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mb-3">
            Your Path to Success — Step by Step
          </h2>
          <p className="text-base sm:text-xl text-slate-500 max-w-2xl mx-auto">
            From curious visitor to confident Life Advisor in just 5 simple steps.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-200 via-violet-200 to-rose-200 mx-24" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-white border-2 border-slate-200 rounded-full flex items-center justify-center text-xs font-bold text-slate-600">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Link
            href="/test"
            className="inline-flex items-center gap-2 bg-sky-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-sky-700 transition-all hover:shadow-lg hover:shadow-sky-200 hover:-translate-y-0.5 transform"
          >
            Begin Step 1 – Take the Test
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
