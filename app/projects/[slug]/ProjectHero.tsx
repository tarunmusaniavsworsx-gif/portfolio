"use client";

import { motion } from "motion/react";

export function ProjectHero({ cover, title }: { cover: string; title: string }) {
  return (
    <motion.img
      src={cover}
      alt={title}
      width={1400}
      height={1000}
      className="absolute inset-0 h-full w-full object-cover"
      initial={{ scale: 1.1 }}
      animate={{ scale: 1 }}
      transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
