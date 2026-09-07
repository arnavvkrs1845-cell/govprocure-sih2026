"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  type Variants,
} from "framer-motion";
import {
  Buildings,
  Clock,
  CurrencyCircleDollar,
  ArrowRight,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface Challenge {
  title: string;
  department: string;
  location: string;
  budget: string;
  deadline: string;
  daysLeft: number;
  tags: string[];
}

const challenges: Challenge[] = [
  {
    title: "AI-Powered Traffic Optimization",
    department: "Transport Dept",
    location: "Pune",
    budget: "₹15L – 25L",
    deadline: "12 days left",
    daysLeft: 12,
    tags: ["AI/ML", "IoT"],
  },
  {
    title: "Blockchain Land Registry",
    department: "Revenue Dept",
    location: "Mumbai",
    budget: "₹30L – 50L",
    deadline: "5 days left",
    daysLeft: 5,
    tags: ["Web3", "Security"],
  },
  {
    title: "Drone-based Crop Surveillance",
    department: "Agriculture Dept",
    location: "Nagpur",
    budget: "₹10L – 15L",
    deadline: "18 days left",
    daysLeft: 18,
    tags: ["Drones", "AgriTech"],
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Challenges() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="marketplace" className="relative py-28 lg:py-36 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-16"
        >
          <div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-french-blue sm:text-5xl">
              Open challenges
            </h2>
            <p className="mt-3 text-lg text-glaucous-700">
              Apply to solve high-impact problems across Maharashtra.
            </p>
          </div>
          <Link
            href="/marketplace"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-french-blue transition-colors hover:text-glaucous"
          >
            View all
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {challenges.map((challenge) => {
            const isUrgent = challenge.daysLeft < 7;

            return (
              <motion.article
                key={challenge.title}
                variants={cardVariants}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-slate-300 hover:shadow-md"
              >
                {/* Tags */}
                <div className="mb-4 flex flex-wrap gap-2">
                  {challenge.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-bold text-french-blue">
                  {challenge.title}
                </h3>

                {/* Department */}
                <p className="mt-2 flex items-center gap-2 text-sm text-glaucous-600">
                  <Buildings weight="duotone" className="h-4 w-4 flex-shrink-0" />
                  {challenge.department}, {challenge.location}
                </p>

                {/* Footer */}
                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 mt-6">
                  <div className="flex items-center gap-2">
                    <CurrencyCircleDollar weight="duotone" className="h-4 w-4 text-glaucous-500" />
                    <span className="text-sm font-semibold text-french-blue">
                      {challenge.budget}
                    </span>
                  </div>

                  <div
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                      isUrgent
                        ? "bg-sweet-peony/10 text-sweet-peony-700"
                        : "bg-slate-100 text-slate-600"
                    )}
                  >
                    <Clock weight="duotone" className="h-3.5 w-3.5" />
                    {challenge.deadline}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
