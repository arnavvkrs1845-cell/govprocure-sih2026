"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Cta() {
  return (
    <section className="relative bg-bright-snow py-28 lg:py-36">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.h2
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="font-display text-4xl font-extrabold tracking-tight text-french-blue sm:text-5xl"
        >
          Ready to get started?
        </motion.h2>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.1 }}
          className="mt-4 h-px w-16 mx-auto bg-french-blue/15"
        />

        <motion.p
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.15 }}
          className="mt-6 mx-auto max-w-md text-base leading-relaxed text-glaucous-600"
        >
          Join 150+ startups and 50+ government departments already using the
          platform.
        </motion.p>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.25 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href="/register/startup"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-3 rounded-full bg-french-blue px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-french-blue-600"
          >
            Get started
            <ArrowRight
              weight="bold"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            />
          </motion.a>

          <motion.a
            href="/login"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-3 rounded-full border border-french-blue/15 px-7 py-3.5 text-sm font-semibold text-french-blue transition-colors hover:border-french-blue/30 hover:bg-french-blue/5"
          >
            Sign in
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
