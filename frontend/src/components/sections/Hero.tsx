"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

const reveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const lineReveal: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-bright-snow">
      {/* Single authored light source — top left */}
      <div className="absolute -top-32 -left-32 h-[600px] w-[600px] rounded-full bg-glaucous/8 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_auto] lg:gap-20">
          {/* Left: editorial text block */}
          <div className="max-w-3xl">
            <motion.p
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-glaucous-600 mb-6"
            >
              SIH 2026 · PS-136
            </motion.p>

            <motion.h1
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-french-blue md:text-7xl lg:text-[5.5rem]"
            >
              startup<span className="text-glaucous-500">.</span>sarthi
            </motion.h1>
            <motion.p
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="text-2xl sm:text-3xl font-bold text-glaucous-800 tracking-tight mt-3"
            >
              Innovation meets governance.
            </motion.p>

            <motion.div
              variants={lineReveal}
              initial="hidden"
              animate="visible"
              className="mt-8 h-px w-24 origin-left bg-french-blue/20"
            />

            <motion.p
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-glaucous-700"
            >
              A procurement platform that connects government departments with
              DPIIT-recognized startups. From discovery to statewide scaling,
              fully GFR compliant.
            </motion.p>

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.45 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <motion.a
                href="#marketplace"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3 rounded-full bg-french-blue px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-french-blue-600"
              >
                Explore challenges
                <ArrowRight
                  weight="bold"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </motion.a>

              <motion.a
                href="/register/startup"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3 rounded-full border border-french-blue/15 px-7 py-3.5 text-sm font-semibold text-french-blue transition-colors hover:border-french-blue/30 hover:bg-french-blue/5"
              >
                Register as a startup
              </motion.a>
            </motion.div>
          </div>

          {/* Right: vertical stat strip — editorial, not card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex flex-col gap-10 border-l border-french-blue/10 pl-10"
          >
            <div>
              <p className="font-display text-3xl font-bold tracking-tight text-french-blue">
                ₹12.5Cr+
              </p>
              <p className="mt-1 text-sm text-glaucous-600">
                procured through the platform
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold tracking-tight text-french-blue">
                150+
              </p>
              <p className="mt-1 text-sm text-glaucous-600">
                verified startups
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold tracking-tight text-french-blue">
                50+
              </p>
              <p className="mt-1 text-sm text-glaucous-600">
                government departments
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
