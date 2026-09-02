"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Freelance Designer",
    avatar: "SM",
    color: "from-rose-500 to-pink-500",
    rating: 5,
    text: "ToolsGrove has become my go-to for quick conversions. The PDF tools and image converters save me hours every week. Love that there's no signup!",
  },
  {
    name: "Ahmed Hassan",
    role: "Full-Stack Developer",
    avatar: "AH",
    color: "from-emerald-500 to-teal-500",
    rating: 5,
    text: "The developer tools section is fantastic. JSON formatter, regex tester, and JWT decoder are all I need daily. Fast, clean, and reliable.",
  },
  {
    name: "Priya Sharma",
    role: "Content Writer",
    avatar: "PS",
    color: "from-violet-500 to-purple-500",
    rating: 5,
    text: "Word counter and text utilities are a lifesaver. The reading time estimator helps me plan my articles perfectly. Best free tools site!",
  },
  {
    name: "James Carter",
    role: "Small Business Owner",
    avatar: "JC",
    color: "from-amber-500 to-orange-500",
    rating: 5,
    text: "The finance calculators helped me plan my loan and ROI. The EMI calculator is spot on. I recommend ToolsGrove to everyone I know.",
  },
  {
    name: "Liu Wei",
    role: "SEO Specialist",
    avatar: "LW",
    color: "from-sky-500 to-blue-500",
    rating: 5,
    text: "Meta tag generator, keyword density checker, and robots.txt generator — everything I need for client work in one place. Brilliant!",
  },
  {
    name: "Maria Garcia",
    role: "Student",
    avatar: "MG",
    color: "from-cyan-500 to-teal-500",
    rating: 5,
    text: "GPA calculator and statistics calculator helped me through my exams. The interface is so clean and easy to use. Thank you ToolsGrove!",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-emerald-50/40 py-16 dark:from-slate-950 dark:to-emerald-950/10 sm:py-20">
      <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400"
          >
            <Star className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600 dark:fill-emerald-400 dark:text-emerald-400" />
            TESTIMONIALS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            Loved by thousands of users
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400"
          >
            Join our growing community of professionals, students, and creators
          </motion.p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:shadow-float dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Quote icon */}
              <div className="absolute right-4 top-4 opacity-10 transition-opacity group-hover:opacity-20">
                <Quote className="h-12 w-12 text-emerald-500" />
              </div>

              {/* Rating */}
              <div className="mb-3 flex items-center gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="relative mb-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.color} text-sm font-bold text-white shadow-md`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 gap-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-center text-white shadow-xl sm:grid-cols-4"
        >
          <div>
            <p className="text-3xl font-bold">2M+</p>
            <p className="text-xs text-emerald-50">Total Users</p>
          </div>
          <div>
            <p className="text-3xl font-bold">15M+</p>
            <p className="text-xs text-emerald-50">Tools Used</p>
          </div>
          <div>
            <p className="text-3xl font-bold">4.8★</p>
            <p className="text-xs text-emerald-50">Avg Rating</p>
          </div>
          <div>
            <p className="text-3xl font-bold">190+</p>
            <p className="text-xs text-emerald-50">Countries</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
