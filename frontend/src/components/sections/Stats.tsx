"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  animate,
} from "framer-motion";

interface StatItem {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  {
    value: 12.5,
    prefix: "₹",
    suffix: "Cr+",
    label: "procured through the platform",
  },
  {
    value: 150,
    suffix: "+",
    label: "verified startups",
  },
  {
    value: 50,
    suffix: "+",
    label: "government departments",
  },
  {
    value: 98,
    suffix: "%",
    label: "satisfaction rate",
  },
];

function AnimatedCounter({
  value,
  prefix,
  suffix,
  inView,
}: {
  value: number;
  prefix?: string;
  suffix: string;
  inView: boolean;
}) {
  const [display, setDisplay] = useState("0");
  const hasAnimated = useRef(false);
  const motionVal = useMotionValue(0);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const isDecimal = value % 1 !== 0;

    const controls = animate(motionVal, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest: number) => {
        setDisplay(
          isDecimal
            ? latest.toFixed(1)
            : Math.round(latest).toLocaleString("en-IN")
        );
      },
    });

    return () => controls.stop();
  }, [inView, value, motionVal]);

  return (
    <span className="font-display text-4xl font-bold tracking-tight text-french-blue tabular-nums sm:text-5xl">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative py-20 lg:py-24 bg-bright-snow">
      <div className="mx-auto max-w-7xl px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-x-8 gap-y-12 border-t border-slate-100 pt-12 lg:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                inView={inView}
              />
              <p className="mt-2 text-sm text-glaucous-600">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
