"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { nasalization } from "@/app/fonts";
import { selfData, experienceData, skillsData } from "@/constant";
import Link from "next/link";
import { LuMapPinned } from "react-icons/lu";
import { Badge } from "../ui/badge";
import { FiExternalLink } from "react-icons/fi";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  // Flatten all skills into a single array for the marquee
  const allTechItems = skillsData.flatMap((category) => category.data);

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 max-w-6xl mx-auto relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 overflow-x-hidden">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.h2
            className={`${nasalization.className} text-4xl md:text-5xl font-bold`}
            style={{ color: "hsl(var(--primary))" }}
            variants={itemVariants}
          >
            About Me
          </motion.h2>
        </motion.div>

        {/* Top Row: Photo + Bio + Location */}
        <motion.div
          className="grid md:grid-cols-[auto_1fr] gap-10 items-start mb-16"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Profile Image */}
          <motion.div
            className="flex justify-center md:justify-start"
            variants={itemVariants}
          >
            <motion.div
              className="relative group w-full"
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="w-full max-w-[280px] h-72 rounded-2xl overflow-hidden relative border-2 group/image mx-auto md:mx-0"
                style={{ borderColor: "hsl(var(--glass-border))" }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src="/images/me.jpg"
                    alt="Profile Picture"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover transition-all duration-500 ease-out filter grayscale group-hover/image:grayscale-0 group-hover/image:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover/image:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Bio Content */}
          <motion.div className="space-y-6" variants={containerVariants}>
            <motion.div
              className="space-y-4 leading-relaxed"
              style={{ color: "hsl(var(--foreground) / 0.8)" }}
              variants={itemVariants}
            >
              {selfData.about.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm hover:text-primary-foreground transition-colors duration-200"
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Location Badge */}
            <motion.div
              className="flex items-center gap-4 text-sm"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href={`https://www.google.com/maps/place/${selfData.current_location.city}+${selfData.current_location.state}+${selfData.current_location.country}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-primary/20 hover:border-primary/50 group transition-all duration-300"
                >
                  <LuMapPinned
                    className="w-4 h-4 transition-colors group-hover:scale-110"
                    style={{ color: "hsl(var(--primary))" }}
                  />
                  <span
                    className="transition-colors"
                    style={{ color: "hsl(var(--foreground))" }}
                  >
                    {selfData.current_location.city},{" "}
                    {selfData.current_location.state}
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Work Experience Card */}
        <motion.div
          className="mb-16"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.h3
            className={`${nasalization.className} text-xl md:text-2xl font-bold mb-6`}
            style={{ color: "hsl(var(--primary))" }}
            variants={itemVariants}
          >
            Work Experience
          </motion.h3>

          <div className="space-y-5">
            {experienceData.map((exp, index) => (
              <motion.div
                key={index}
                className="relative rounded-2xl overflow-hidden border p-5 md:p-6 transition-all duration-300 hover:shadow-lg"
                style={{
                  background: "hsl(var(--glass-bg))",
                  borderColor: "hsl(var(--glass-border))",
                }}
                variants={itemVariants}
                whileHover={{ y: -3, scale: 1.005 }}
                transition={{ duration: 0.2 }}
              >
                {/* Top gradient bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{
                    background:
                      "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)), hsl(var(--accent)))",
                    opacity: 0.6,
                  }}
                />

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                  <div>
                    <h4
                      className="text-lg font-bold font-nasalization"
                      style={{ color: "hsl(var(--primary))" }}
                    >
                      {exp.role}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className="text-sm font-medium"
                        style={{ color: "hsl(var(--foreground) / 0.9)" }}
                      >
                        {exp.company}
                      </span>
                      {exp.url && (
                        <Link
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:scale-110 transition-transform"
                        >
                          <FiExternalLink
                            className="w-3.5 h-3.5"
                            style={{ color: "hsl(var(--secondary))" }}
                          />
                        </Link>
                      )}
                    </div>
                  </div>
                  <span
                    className="text-xs font-mono px-3 py-1 rounded-full border shrink-0"
                    style={{
                      borderColor: "hsl(var(--primary) / 0.3)",
                      color: "hsl(var(--foreground) / 0.7)",
                      background: "hsl(var(--primary) / 0.08)",
                    }}
                  >
                    {exp.year}
                  </span>
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.description.map((point, i) => (
                    <li
                      key={i}
                      className="text-xs flex items-start gap-2"
                      style={{ color: "hsl(var(--foreground) / 0.7)" }}
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{
                          background:
                            "linear-gradient(45deg, hsl(var(--primary)), hsl(var(--secondary)))",
                        }}
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-[10px] transition-colors duration-200 font-mono px-2.5 py-0.5 hover:bg-primary/10"
                      style={{
                        borderColor: "hsl(var(--primary) / 0.3)",
                        color: "hsl(var(--foreground) / 0.9)",
                        backgroundColor: "hsl(var(--primary) / 0.1)",
                        borderRadius: "0.5rem",
                      }}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack Marquee */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.h3
            className={`${nasalization.className} text-xl md:text-2xl font-bold mb-6`}
            style={{ color: "hsl(var(--primary))" }}
            variants={itemVariants}
          >
            Tech Stack
          </motion.h3>

          <motion.div
            className="relative overflow-hidden rounded-2xl border py-6"
            style={{
              background: "hsl(var(--glass-bg))",
              borderColor: "hsl(var(--glass-border))",
            }}
            variants={itemVariants}
          >
            {/* Left fade */}
            <div
              className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, hsl(245 30% 3% / 1), transparent)",
              }}
            />
            {/* Right fade */}
            <div
              className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to left, hsl(245 30% 3% / 1), transparent)",
              }}
            />

            <div className="marquee-infinite">
              {/* Tripled for seamless loop */}
              {[...allTechItems, ...allTechItems, ...allTechItems].map(
                (tech, index) => {
                  const IconComponent = tech.logoComponent;
                  return (
                    <div
                      key={`${tech.title}-${index}`}
                      className="flex items-center gap-2.5 px-5 py-2 mx-2 rounded-xl border transition-all duration-200 hover:scale-105 shrink-0"
                      style={{
                        borderColor: "hsl(var(--glass-border))",
                        background: "hsl(var(--glass-bg-light))",
                      }}
                    >
                      <IconComponent
                        // @ts-expect-error - dynamic icon components
                        className="w-5 h-5 shrink-0"
                        style={{ color: tech.color || "hsl(var(--primary))" }}
                      />
                      <span
                        className="text-xs font-mono whitespace-nowrap"
                        style={{ color: "hsl(var(--foreground) / 0.9)" }}
                      >
                        {tech.title}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
