"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";

import { Navbar, Footer, Background } from "@/components/common";
import { CertificationCard } from "@/components/Cards";
import { certificationsData, type CertificationCategory } from "@/constant";
import { nasalization } from "@/app/fonts";

type FilterOption = "All" | CertificationCategory;

const FILTER_ORDER: FilterOption[] = [
  "All",
  "Certification",
  "Training",
  "Workshop",
  "Internship",
  "Badge",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const availableFilters = useMemo(() => {
    const counts = new Map<FilterOption, number>([
      ["All", certificationsData.length],
    ]);
    for (const item of certificationsData) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return FILTER_ORDER.filter((f) => (counts.get(f) ?? 0) > 0).map((f) => ({
      label: f,
      count: counts.get(f) ?? 0,
    }));
  }, []);

  const filteredCertifications = useMemo(() => {
    if (activeFilter === "All") return certificationsData;
    return certificationsData.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20">
      <Background />
      <Navbar />

      <main className="container mx-auto px-4 pt-32 pb-20 max-w-6xl flex-grow relative z-10">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="text-center md:text-left"
            variants={itemVariants}
          >
            <h1
              className={`${nasalization.className} text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-secondary mb-2`}
            >
              Certifications
            </h1>
            <p className="text-sm text-muted-foreground font-inter">
              Verified courses, training programs, workshops, internship
              credentials, and achievements
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-secondary/30 bg-card/30 hover:bg-secondary/10 transition-colors duration-200 text-sm font-medium text-foreground"
            >
              <FiArrowLeft className="w-4 h-4 text-secondary" />
              Back to Home
            </Link>
          </motion.div>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          {availableFilters.map(({ label, count }) => {
            const isActive = activeFilter === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setActiveFilter(label)}
                className="px-4 py-1.5 rounded-full text-xs font-mono border transition-all duration-200 flex items-center gap-2"
                style={{
                  backgroundColor: isActive
                    ? "hsl(var(--secondary) / 0.25)"
                    : "hsl(var(--glass-bg))",
                  borderColor: isActive
                    ? "hsl(var(--secondary) / 0.8)"
                    : "hsl(var(--glass-border))",
                  color: isActive
                    ? "hsl(var(--primary))"
                    : "hsl(var(--foreground) / 0.75)",
                }}
              >
                <span>{label}</span>
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: isActive
                      ? "hsl(var(--primary) / 0.2)"
                      : "hsl(var(--foreground) / 0.08)",
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCertifications.map((certification, index) => (
              <CertificationCard
                key={`${certification.title}-${certification.issuer}`}
                index={index}
                certification={certification}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
