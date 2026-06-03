"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, CheckCircle2, Shield } from "lucide-react";
import Link from "next/link";

const questions = [
  {
    id: 1,
    question: "Do you genuinely enjoy meeting new people and building relationships?",
    options: [
      { label: "Yes, I love connecting with people", score: 3 },
      { label: "Sometimes, when the situation is right", score: 2 },
      { label: "I prefer working alone mostly", score: 1 },
      { label: "No, social interaction drains me", score: 0 },
    ],
  },
  {
    id: 2,
    question: "Are you comfortable guiding others through important financial decisions?",
    options: [
      { label: "Absolutely — I enjoy helping people make smart choices", score: 3 },
      { label: "Yes, with proper training and support", score: 3 },
      { label: "Maybe, I would need significant training first", score: 2 },
      { label: "No, I don't feel confident in that role", score: 0 },
    ],
  },
  {
    id: 3,
    question: "Do you prefer working with flexible hours and being your own boss?",
    options: [
      { label: "Yes! Freedom and flexibility are very important to me", score: 3 },
      { label: "I appreciate flexibility but also like some structure", score: 2 },
      { label: "I prefer a regular 9-to-5 schedule", score: 1 },
      { label: "I need clear fixed working hours to function well", score: 0 },
    ],
  },
  {
    id: 4,
    question: "Would you describe yourself as a goal-oriented, driven individual?",
    options: [
      { label: "Definitely — I set goals and push hard to achieve them", score: 3 },
      { label: "Yes, when the goals are personally meaningful to me", score: 3 },
      { label: "Somewhat — I try but sometimes lose motivation", score: 1 },
      { label: "Not really — I take things as they come", score: 0 },
    ],
  },
  {
    id: 5,
    question: "Are you interested in creating an independent income source without a fixed ceiling?",
    options: [
      { label: "Yes, I want unlimited earning potential", score: 3 },
      { label: "Yes, a side income alongside my main job would be great", score: 2 },
      { label: "I prefer a predictable fixed salary", score: 1 },
      { label: "Income growth doesn't motivate me much", score: 0 },
    ],
  },
  {
    id: 6,
    question: "Do you feel motivated by the idea of making a positive impact in people's lives?",
    options: [
      { label: "Very much — purpose-driven work is what I seek", score: 3 },
      { label: "Yes, it would make the work more meaningful", score: 2 },
      { label: "It's nice but not a major factor for me", score: 1 },
      { label: "I prioritize financial reward over purpose", score: 0 },
    ],
  },
  {
    id: 7,
    question: "Are you willing to dedicate time to learning and professional growth?",
    options: [
      { label: "Absolutely — I love learning new skills", score: 3 },
      { label: "Yes, if the training is structured and practical", score: 3 },
      { label: "Somewhat — depends on the time commitment required", score: 1 },
      { label: "Not really — I prefer roles with minimal learning curve", score: 0 },
    ],
  },
];

const finalQuestion = {
  question:
    "Do you want to learn the path to success while protecting the future of others?",
  subtext:
    "Would you like to build a career where you can protect families and grow financially?",
};

export default function TestPage() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [showFinal, setShowFinal] = useState(false);
  const [direction, setDirection] = useState(1);

  const totalSteps = questions.length;
  const progress = ((current + 1) / (totalSteps + 1)) * 100;

  function handleAnswer(score: number) {
    setSelected(score);
  }

  function handleNext() {
    if (selected === null) return;
    const newAnswers = [...answers, selected];
    setAnswers(newAnswers);
    setSelected(null);
    setDirection(1);

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setShowFinal(true);
    }
  }

  function handleBack() {
    if (current === 0) return;
    setDirection(-1);
    const newAnswers = answers.slice(0, -1);
    setAnswers(newAnswers);
    setCurrent(current - 1);
    setSelected(null);
  }

  function handleFinalYes() {
    const score = answers.reduce((a, b) => a + b, 0);
    sessionStorage.setItem("testScore", score.toString());
    router.push("/apply");
  }

  function handleFinalNo() {
    router.push("/not-interested");
  }

  const scoreTotal = answers.reduce((a, b) => a + b, 0);
  const maxScore = questions.length * 3;

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-indigo-50 flex flex-col">
      {/* Header */}
      <div className="p-4 sm:p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-sky-600 w-fit">
          <Shield className="w-5 h-5" />
          <span className="text-sm">LifeAdvisor Careers</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-slate-500 mb-2">
              <span>Question {showFinal ? totalSteps + 1 : current + 1} of {totalSteps + 1}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full"
                animate={{ width: `${showFinal ? 100 : progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            {!showFinal ? (
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-10"
              >
                <div className="text-center mb-5 sm:mb-8">
                  <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-sky-100 rounded-xl sm:rounded-2xl text-sky-600 font-bold text-base sm:text-lg mb-3 sm:mb-4">
                    {current + 1}
                  </div>
                  <h2 className="text-lg sm:text-2xl font-bold text-slate-800 leading-snug">
                    {questions[current].question}
                  </h2>
                </div>

                <div className="space-y-3">
                  {questions[current].options.map((opt, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleAnswer(opt.score)}
                      className={`w-full text-left p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 flex items-center gap-3 ${
                        selected === opt.score
                          ? "border-sky-500 bg-sky-50 text-sky-800"
                          : "border-slate-200 hover:border-sky-200 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                        selected === opt.score ? "border-sky-500 bg-sky-500" : "border-slate-300"
                      }`}>
                        {selected === opt.score && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <span className="text-sm sm:text-base font-medium">{opt.label}</span>
                    </motion.button>
                  ))}
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={handleBack}
                    disabled={current === 0}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                  <motion.button
                    onClick={handleNext}
                    disabled={selected === null}
                    whileHover={selected !== null ? { scale: 1.03 } : {}}
                    whileTap={selected !== null ? { scale: 0.97 } : {}}
                    className="flex items-center gap-2 bg-sky-600 text-white px-8 py-3 rounded-full font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-sky-700 transition-all"
                  >
                    {current < questions.length - 1 ? "Next" : "See Result"}
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="final"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </motion.div>

                <div className="mb-2">
                  <span className="text-sm font-medium text-slate-500">Your Suitability Score</span>
                  <div className="text-4xl font-bold text-sky-600 mt-1">
                    {scoreTotal}/{maxScore}
                  </div>
                  <div className="text-sm text-slate-500 mt-1">
                    {scoreTotal >= 14
                      ? "Excellent fit for a Life Advisor career!"
                      : scoreTotal >= 10
                      ? "Good potential — with training, you can excel!"
                      : "This career has a learning curve, but motivation matters most!"}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-sky-50 to-indigo-50 rounded-2xl p-6 my-6">
                  <h2 className="text-xl font-bold text-slate-800 mb-2">
                    {finalQuestion.question}
                  </h2>
                  <p className="text-slate-600 text-sm">{finalQuestion.subtext}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleFinalYes}
                    className="bg-sky-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-sky-700 transition-all hover:shadow-lg"
                  >
                    YES – Show Me How!
                  </motion.button>
                  <button
                    onClick={handleFinalNo}
                    className="border-2 border-slate-200 text-slate-600 px-10 py-4 rounded-full font-semibold hover:border-slate-300 transition-all"
                  >
                    No, not right now
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
