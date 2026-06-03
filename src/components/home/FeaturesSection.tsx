"use client";

import { motion } from "framer-motion";
import {
  TrendingUp, Clock, Award, User, Users, Heart, BookOpen, Briefcase,
} from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Unlimited Earning Potential",
    description: "No salary caps. Your income grows directly with your effort and client base.",
    color: "bg-emerald-50 text-emerald-600",
    border: "hover:border-emerald-300",
  },
  {
    icon: Clock,
    title: "Flexible Working Hours",
    description: "Manage your own schedule. Work part-time, full-time, or around your family.",
    color: "bg-sky-50 text-sky-600",
    border: "hover:border-sky-300",
  },
  {
    icon: Award,
    title: "Career Growth Opportunities",
    description: "Advance from Advisor to Branch Manager and beyond with a clear promotion path.",
    color: "bg-violet-50 text-violet-600",
    border: "hover:border-violet-300",
  },
  {
    icon: User,
    title: "Personal Brand Building",
    description: "Become a trusted name in your community. Build relationships that last decades.",
    color: "bg-amber-50 text-amber-600",
    border: "hover:border-amber-300",
  },
  {
    icon: Users,
    title: "Leadership Opportunities",
    description: "Build and lead your own team. Earn overriding commissions on team performance.",
    color: "bg-rose-50 text-rose-600",
    border: "hover:border-rose-300",
  },
  {
    icon: Heart,
    title: "Protect Families",
    description: "Do meaningful work — help families stay financially protected against life's uncertainties.",
    color: "bg-pink-50 text-pink-600",
    border: "hover:border-pink-300",
  },
  {
    icon: BookOpen,
    title: "Training & Mentorship",
    description: "Receive world-class training, ongoing mentorship, and all the tools to succeed.",
    color: "bg-teal-50 text-teal-600",
    border: "hover:border-teal-300",
  },
  {
    icon: Briefcase,
    title: "Be Your Own Boss",
    description: "Work independently. No micromanagement. Your success is entirely in your hands.",
    color: "bg-indigo-50 text-indigo-600",
    border: "hover:border-indigo-300",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-14 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block bg-sky-100 text-sky-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Why Life Advisor?
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mb-3">
            Everything You Need to Thrive
          </h2>
          <p className="text-base sm:text-xl text-slate-500 max-w-2xl mx-auto">
            A career that blends purpose, freedom, and financial growth — all in one role.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                variants={item}
                whileHover={{ y: -4 }}
                className={`bg-white border-2 border-slate-100 ${feat.border} rounded-2xl p-6 transition-all duration-300 cursor-default`}
              >
                <div className={`w-12 h-12 ${feat.color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{feat.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feat.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
