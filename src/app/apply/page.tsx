"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Shield, Send, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";

const OTP_ENABLED = process.env.NEXT_PUBLIC_OTP_ENABLED === "true";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z
    .string()
    .refine((val) => /^[6-9]\d{9}$/.test(val), "Enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .min(1, "Email is required")
    .refine((val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), "Enter a valid email address"),
  address: z.string().min(5, "Address is required"),
  qualification: z.string().min(1, "Please select your qualification"),
  reason: z.string().min(20, "Please write at least 20 characters"),
  consent: z.boolean().refine((val) => val === true, { message: "You must agree to proceed" }),
});

type FormData = z.infer<typeof schema>;

const qualifications = [
  "10th Pass",
  "12th Pass",
  "Diploma",
  "Graduate",
  "Post Graduate",
  "Professional Degree",
];

export default function ApplyPage() {
  const router = useRouter();
  const [step, setStep] = useState<"form" | "otp" | "submitting">("form");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [formData, setFormData] = useState<FormData | null>(null);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [devOtp, setDevOtp] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const mobile = watch("mobile");

  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  async function sendOTP() {
    if (!mobile || !/^[6-9]\d{9}$/.test(mobile)) return;
    setSendingOtp(true);
    try {
      const res = await fetch("/api/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: `+91${mobile}` }),
      });
      const data = await res.json();
      if (res.ok) {
        setCountdown(60);
        if (data.devOtp) setDevOtp(data.devOtp);
      }
    } finally {
      setSendingOtp(false);
    }
  }

  async function submitApplication(data: FormData, otpCode?: string) {
    const score = sessionStorage.getItem("testScore") || "0";
    const res = await fetch("/api/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        mobile: `+91${data.mobile}`,
        ...(otpCode ? { otp: otpCode } : {}),
        testScore: parseInt(score),
      }),
    });
    return res;
  }

  async function onSubmit(data: FormData) {
    if (!OTP_ENABLED) {
      // Skip OTP — submit directly
      setStep("submitting");
      try {
        const res = await submitApplication(data);
        if (res.ok) {
          router.push("/thank-you");
        } else {
          const err = await res.json();
          setOtpError(err.message || "Submission failed. Please try again.");
          setStep("form");
        }
      } catch {
        setOtpError("Network error. Please try again.");
        setStep("form");
      }
      return;
    }

    // OTP flow
    setFormData(data);
    await sendOTP();
    setStep("otp");
  }

  async function verifyAndSubmit() {
    if (!otp || otp.length !== 6) {
      setOtpError("Enter the 6-digit OTP");
      return;
    }
    setOtpError("");
    setStep("submitting");

    try {
      const res = await submitApplication(formData!, otp);
      if (res.ok) {
        router.push("/thank-you");
      } else {
        const err = await res.json();
        setOtpError(err.message || "Verification failed. Please try again.");
        setStep("otp");
      }
    } catch {
      setOtpError("Network error. Please try again.");
      setStep("otp");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-indigo-50 flex flex-col">
      <div className="p-4 sm:p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-sky-600 w-fit">
          <Shield className="w-5 h-5" />
          <span className="text-sm">LifeAdvisor Careers</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Submitting overlay */}
            {step === "submitting" && (
              <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
                <Loader2 className="w-12 h-12 text-sky-600 animate-spin mx-auto mb-4" />
                <p className="text-slate-600 font-medium">Submitting your application...</p>
              </div>
            )}

            {/* Application Form */}
            {step === "form" && (
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-10">
                <div className="text-center mb-6 sm:mb-8">
                  <h1 className="text-xl sm:text-3xl font-bold text-slate-800 mb-2">
                    Book Your Career Guidance Session
                  </h1>
                  <p className="text-sm sm:text-base text-slate-500">
                    Fill in your details and we&apos;ll reach out within 24 hours.
                  </p>
                </div>

                {otpError && (
                  <div className="mb-4 bg-rose-50 border border-rose-100 text-rose-600 text-sm px-4 py-3 rounded-xl">
                    {otpError}
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      {...register("fullName")}
                      placeholder="Rajesh Kumar"
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors text-slate-800"
                    />
                    {errors.fullName && (
                      <p className="text-rose-500 text-xs mt-1">{errors.fullName.message}</p>
                    )}
                  </div>

                  {/* Mobile */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex">
                      <span className="flex items-center px-3 border-2 border-r-0 border-slate-200 rounded-l-xl text-slate-500 text-sm bg-slate-50">
                        +91
                      </span>
                      <input
                        {...register("mobile")}
                        placeholder="9876543210"
                        maxLength={10}
                        className="flex-1 border-2 border-slate-200 rounded-r-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors text-slate-800"
                      />
                    </div>
                    {errors.mobile && (
                      <p className="text-rose-500 text-xs mt-1">{errors.mobile.message}</p>
                    )}
                  </div>

                  {/* Email (optional) */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Email ID <span className="text-rose-500">*</span>
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="you@email.com"
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors text-slate-800"
                    />
                    {errors.email && (
                      <p className="text-rose-500 text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      {...register("address")}
                      placeholder="City, State"
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors text-slate-800"
                    />
                    {errors.address && (
                      <p className="text-rose-500 text-xs mt-1">{errors.address.message}</p>
                    )}
                  </div>

                  {/* Qualification */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Qualification <span className="text-rose-500">*</span>
                    </label>
                    <select
                      {...register("qualification")}
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors text-slate-800 bg-white"
                    >
                      <option value="">Select your qualification</option>
                      {qualifications.map((q) => (
                        <option key={q} value={q}>{q}</option>
                      ))}
                    </select>
                    {errors.qualification && (
                      <p className="text-rose-500 text-xs mt-1">{errors.qualification.message}</p>
                    )}
                  </div>

                  {/* Reason */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Why do you want to become a Life Advisor? <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      {...register("reason")}
                      rows={3}
                      placeholder="Tell us what motivates you to explore this career..."
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors text-slate-800 resize-none"
                    />
                    {errors.reason && (
                      <p className="text-rose-500 text-xs mt-1">{errors.reason.message}</p>
                    )}
                  </div>

                  {/* Consent */}
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      {...register("consent")}
                      className="mt-1 w-4 h-4 accent-sky-600 cursor-pointer"
                    />
                    <label className="text-sm text-slate-600">
                      I consent to being contacted by the LifeAdvisor Careers team via call, SMS, and WhatsApp regarding my application.
                    </label>
                  </div>
                  {errors.consent && (
                    <p className="text-rose-500 text-xs -mt-2">{errors.consent.message}</p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-sky-600 text-white py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg hover:bg-sky-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Book My Career Guidance Session
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            )}

            {/* OTP Screen (only shown when OTP_ENABLED=true) */}
            {step === "otp" && (
              <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-sky-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">
                    Verify Your Mobile Number
                  </h2>
                  <p className="text-slate-500">
                    We sent a 6-digit OTP to <strong>+91 {formData?.mobile}</strong>
                  </p>
                  {devOtp && (
                    <div className="mt-3 bg-amber-50 border border-amber-200 text-amber-700 text-sm px-4 py-2 rounded-xl inline-block">
                      Dev Mode OTP: <strong>{devOtp}</strong>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Enter OTP
                    </label>
                    <input
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="• • • • • •"
                      maxLength={6}
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-4 text-center text-3xl tracking-[0.5em] font-bold focus:outline-none focus:border-sky-500 transition-colors text-slate-800"
                    />
                    {otpError && <p className="text-rose-500 text-xs mt-1 text-center">{otpError}</p>}
                  </div>

                  <motion.button
                    onClick={verifyAndSubmit}
                    disabled={otp.length !== 6}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-sky-600 text-white py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg hover:bg-sky-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <CheckCircle2 className="w-5 h-5" /> Verify & Submit
                  </motion.button>

                  <div className="text-center">
                    {countdown > 0 ? (
                      <p className="text-slate-500 text-sm">Resend OTP in {countdown}s</p>
                    ) : (
                      <button
                        onClick={sendOTP}
                        disabled={sendingOtp}
                        className="text-sky-600 text-sm font-medium hover:underline disabled:opacity-60"
                      >
                        {sendingOtp ? "Sending..." : "Resend OTP"}
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => { setStep("form"); setOtp(""); setOtpError(""); }}
                    className="w-full text-slate-500 text-sm hover:text-slate-700 transition-colors"
                  >
                    ← Back to form
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
