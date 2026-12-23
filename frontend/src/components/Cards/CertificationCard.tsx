"use client";

import { FC, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiExternalLink,
  FiFileText,
  FiAward,
  FiBriefcase,
  FiBookOpen,
  FiTool,
  FiStar,
} from "react-icons/fi";
import { HiDownload } from "react-icons/hi";

import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import type { CertificationCategory, CertificationItem } from "@/constant";

interface CertificationCardProps {
  index: number;
  certification: CertificationItem;
}

const CategoryIcon: FC<{ category: CertificationCategory }> = ({
  category,
}) => {
  const props = {
    className: "w-3.5 h-3.5",
    style: { color: "hsl(var(--secondary))" },
  };
  switch (category) {
    case "Internship":
      return <FiBriefcase {...props} />;
    case "Training":
      return <FiBookOpen {...props} />;
    case "Workshop":
      return <FiTool {...props} />;
    case "Badge":
      return <FiStar {...props} />;
    default:
      return <FiAward {...props} />;
  }
};

export const CertificationCard: FC<CertificationCardProps> = ({
  index,
  certification,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-50px",
  });

  const {
    title,
    issuer,
    date,
    category,
    credentialId,
    credentialUrl,
    fileUrl,
    previewUrl,
    description,
    skills,
  } = certification;

  const hasActions = Boolean(fileUrl || credentialUrl);

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -4,
        scale: 1.015,
        transition: { duration: 0.2 },
      }}
      className="group h-full"
    >
      <Card
        className="relative overflow-hidden backdrop-blur-xl border transition-all duration-300 h-full flex flex-col shadow-lg hover:shadow-xl rounded-2xl py-0"
        style={{
          background: "hsl(var(--glass-bg))",
          borderColor: "hsl(var(--glass-border))",
          borderRadius: "1rem",
        }}
      >
        {/* Top gradient accent bar matching portfolio class-card theme */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)), hsl(var(--accent)))",
            opacity: 0.7,
          }}
        />

        <div className="relative z-10 p-5 flex flex-col flex-grow">
          {/* Header Row: Category + Date */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <Badge
              variant="outline"
              className="text-xs font-mono px-2.5 py-0.5 flex items-center gap-1.5"
              style={{
                borderColor: "hsl(var(--secondary) / 0.4)",
                color: "hsl(var(--foreground) / 0.9)",
                backgroundColor: "hsl(var(--secondary) / 0.15)",
                borderRadius: "0.5rem",
              }}
            >
              <CategoryIcon category={category} />
              {category}
            </Badge>
            <span
              className="text-xs font-mono shrink-0"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              {date}
            </span>
          </div>

          {/* Title & Issuer */}
          <h3
            className="text-lg font-bold mb-1.5 font-nasalization leading-snug"
            style={{ color: "hsl(var(--primary))" }}
          >
            {title}
          </h3>
          {/* Issuer */}
          <p
            className="text-sm font-medium mb-3 font-inter"
            style={{ color: "hsl(var(--secondary))" }}
          >
            {issuer}
          </p>

          {/* Optional Inline Preview (image / animated GIF) */}
          {previewUrl && (
            <a
              href={fileUrl || previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block mb-4 rounded-xl overflow-hidden border transition-all duration-300 hover:border-primary/60"
              style={{
                borderColor: "hsl(var(--glass-border))",
                backgroundColor: "hsl(var(--void))",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt={`${title} certificate`}
                loading="lazy"
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </a>
          )}

          {/* Description */}
          {description && (
            <p
              className="text-sm mb-4 font-inter leading-relaxed"
              style={{ color: "hsl(var(--foreground) / 0.8)" }}
            >
              {description}
            </p>
          )}

          {/* Credential ID */}
          {credentialId && (
            <p
              className="text-xs font-mono mb-4 px-2.5 py-1 rounded-md border w-fit"
              style={{
                color: "hsl(var(--foreground) / 0.75)",
                borderColor: "hsl(var(--glass-border))",
                backgroundColor: "hsl(var(--glass-bg-light))",
              }}
            >
              ID: {credentialId}
            </p>
          )}

          {/* Skills */}
          {skills && skills.length > 0 && (
            <div
              className={`flex flex-wrap gap-2 mt-auto pt-2 ${
                hasActions ? "mb-5" : ""
              }`}
            >
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="text-xs transition-colors duration-200 font-mono px-2.5 py-0.5 hover:bg-primary/10"
                  style={{
                    borderColor: "hsl(var(--primary) / 0.3)",
                    color: "hsl(var(--foreground) / 0.9)",
                    backgroundColor: "hsl(var(--primary) / 0.1)",
                    borderRadius: "0.5rem",
                  }}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          )}

          {/* Actions */}
          {hasActions && (
            <div
              className={`flex flex-wrap gap-2.5 ${
                skills && skills.length > 0 ? "" : "mt-auto pt-2"
              }`}
            >
              {fileUrl && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 transition-colors duration-200 font-mono text-xs hover:border-primary/60"
                    style={{
                      backgroundColor: "hsl(var(--glass-bg-light))",
                      borderColor: "hsl(var(--glass-border))",
                      color: "hsl(var(--foreground))",
                    }}
                    asChild
                  >
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiFileText className="w-4 h-4 mr-1.5" />
                      View
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="transition-colors duration-200 font-mono text-xs hover:border-primary/60"
                    style={{
                      backgroundColor: "hsl(var(--glass-bg-light))",
                      borderColor: "hsl(var(--glass-border))",
                      color: "hsl(var(--foreground))",
                    }}
                    asChild
                  >
                    <a href={fileUrl} download aria-label={`Download ${title}`}>
                      <HiDownload className="w-4 h-4" />
                    </a>
                  </Button>
                </>
              )}
              {credentialUrl && (
                <Button
                  size="sm"
                  className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-colors duration-200 font-mono text-xs"
                  asChild
                >
                  <a
                    href={credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiExternalLink className="w-4 h-4 mr-1.5" />
                    Verify
                  </a>
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};
