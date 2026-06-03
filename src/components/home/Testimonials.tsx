"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai, Maharashtra",
    role: "Life Advisor since 2021",
    avatar: "👩‍💼",
    stars: 5,
    quote:
      "I was a homemaker with no corporate experience. Today I earn ₹80,000 per month and lead a team of 12. This career gave me identity, income, and independence.",
  },
  {
    name: "Rajesh Kumar",
    location: "Jaipur, Rajasthan",
    role: "Senior Advisor since 2020",
    avatar: "👨‍💼",
    stars: 5,
    quote:
      "After losing my job during COVID, a friend told me about Life Advisor careers. In 3 years, I've built a clientele of 300+ families and crossed ₹1.5L monthly income.",
  },
  {
    name: "Anita Patel",
    location: "Ahmedabad, Gujarat",
    role: "Branch Manager since 2022",
    avatar: "👩‍🏫",
    stars: 5,
    quote:
      "The training and mentorship here is world-class. I went from complete beginner to Branch Manager in just 18 months. The support system is phenomenal.",
  },
  {
    name: "Suresh Nair",
    location: "Kochi, Kerala",
    role: "Life Advisor since 2023",
    avatar: "👨‍🎓",
    stars: 5,
    quote:
      "Even as a freshly retired teacher, they welcomed me with open arms. I now earn alongside my pension and feel proud to help families secure their futures.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-14 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Success Stories
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mb-3">
            Real People. Real Transformation.
          </h2>
          <p className="text-base sm:text-xl text-slate-500 max-w-2xl mx-auto">
            Thousands have already changed their lives — here&apos;s what they say.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-slate-50 to-white border border-slate-100 rounded-2xl sm:rounded-3xl p-5 sm:p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-sky-100 fill-sky-100" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-slate-700 leading-relaxed mb-5 text-sm sm:text-lg">&ldquo;{t.quote}&rdquo;</p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center text-3xl">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-slate-800">{t.name}</div>
                  <div className="text-sm text-sky-600 font-medium">{t.role}</div>
                  <div className="text-xs text-slate-400">{t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
