"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, Phone, Shield } from "lucide-react";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-sky-50 flex flex-col">
      <div className="p-4 sm:p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-sky-600 w-fit">
          <Shield className="w-5 h-5" />
          <span className="text-sm">LifeAdvisor Careers</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 className="w-12 h-12 text-emerald-600" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <h1 className="text-4xl font-bold text-slate-800 mb-4">
              You&apos;re All Set! 🎉
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Thank you for applying! Your career guidance session has been booked. Our team will contact you within <strong>24 hours</strong> to schedule your personal session.
            </p>

            <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 text-left space-y-5">
              <h2 className="text-lg font-bold text-slate-800 text-center mb-2">What happens next?</h2>

              {[
                {
                  icon: Phone,
                  color: "bg-sky-100 text-sky-600",
                  title: "We call you",
                  desc: "A senior advisor will call you to introduce themselves and understand your goals.",
                },
                {
                  icon: Calendar,
                  color: "bg-violet-100 text-violet-600",
                  title: "Schedule your session",
                  desc: "We'll book a convenient time for a Zoom/Meet career guidance session.",
                },
                {
                  icon: CheckCircle2,
                  color: "bg-emerald-100 text-emerald-600",
                  title: "Start your journey",
                  desc: "Get onboarded, trained, and start building your Life Advisor career!",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">{item.title}</div>
                      <div className="text-sm text-slate-500">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              href="/"
              className="inline-block bg-sky-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-sky-700 transition-all"
            >
              Back to Homepage
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
