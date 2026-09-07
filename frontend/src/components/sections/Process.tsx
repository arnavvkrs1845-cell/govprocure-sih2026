"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  type Variants,
} from "framer-motion";
import {
  MagnifyingGlass,
  Flask,
  ShieldCheck,
  Rocket,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Identify",
    description:
      "AI-powered semantic matching connects government challenges with the most relevant startup solutions.",
    icon: MagnifyingGlass,
  },
  {
    title: "Pilot",
    description:
      "Run controlled sandboxed evaluations with real-time KPI tracking and auto-generated compliance reports.",
    icon: Flask,
  },
  {
    title: "Procure",
    description:
      "Full GFR-compliant workflow engine with built-in DPIIT exemptions and automated EMD waivers.",
    icon: ShieldCheck,
  },
  {
    title: "Scale",
    description:
      "One-click replication allows successful pilots to be adopted statewide across multiple districts.",
    icon: Rocket,
  },
] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="relative py-28 lg:py-36 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8" ref={ref}>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr] lg:items-start">
          {/* Left: sticky heading block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-32"
          >
            <h2 className="font-display text-4xl font-bold tracking-tight text-french-blue sm:text-5xl">
              How it
              <br />
              works.
            </h2>
            <div className="mt-6 h-px w-16 bg-french-blue/15" />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-glaucous-700">
              Four stages from problem discovery to statewide deployment.
              Each stage has built-in compliance checkpoints.
            </p>
          </motion.div>

          {/* Right: editorial step list */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-1"
          >
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  variants={itemVariants}
                  className="group grid grid-cols-[auto_1fr] gap-6 border-t border-slate-100 py-8 first:border-t-0"
                >
                  {/* Number + icon column */}
                  <div className="flex items-start gap-4">
                    <span className="font-display text-xs font-semibold text-slate-300 tabular-nums mt-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-french-blue/5 transition-colors group-hover:bg-french-blue/10">
                      <Icon
                        weight="duotone"
                        className="h-5 w-5 text-french-blue"
                      />
                    </div>
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="font-display text-lg font-bold text-french-blue">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-glaucous-700/80">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
