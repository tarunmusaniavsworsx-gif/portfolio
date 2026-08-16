"use client";

import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({
  eyebrow,
  headline,
  subheadline,
  description,
  backgroundImageUrl,
  primaryCtaText,
  primaryCtaUrl,
  secondaryCtaText,
  secondaryCtaUrl,
}: {
  eyebrow: string;
  headline: string;
  subheadline?: string | null;
  description: string;
  backgroundImageUrl: string;
  primaryCtaText: string;
  primaryCtaUrl: string;
  secondaryCtaText?: string | null;
  secondaryCtaUrl?: string | null;
}) {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      <motion.img
        src={backgroundImageUrl}
        alt={headline}
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-foreground/25" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-16 md:px-12 md:pb-20">
        <motion.p
          className="text-[0.6875rem] uppercase tracking-[0.22em] text-background/70"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          className="mt-5 font-display text-[3rem] leading-[0.96] tracking-tight text-background md:text-[7.5rem]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.45, ease }}
        >
          {headline}
        </motion.h1>

        {subheadline && (
          <motion.p
            className="mt-4 max-w-lg text-sm uppercase tracking-[0.14em] text-background/80 md:text-base"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease }}
          >
            {subheadline}
          </motion.p>
        )}

        <motion.p
          className="mt-6 max-w-md text-sm leading-8 text-background/75 md:text-base"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.7, ease }}
        >
          {description}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85, ease }}
        >
          <Link
            href={primaryCtaUrl}
            className="border-b border-background pb-1 text-[0.75rem] uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-70"
          >
            {primaryCtaText}
          </Link>
          {secondaryCtaText && secondaryCtaUrl && (
            <Link
              href={secondaryCtaUrl}
              className="link-underline text-[0.75rem] uppercase tracking-[0.2em] text-background/80"
            >
              {secondaryCtaText}
            </Link>
          )}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 right-6 z-10 hidden text-[0.625rem] uppercase tracking-[0.22em] text-background/60 md:block md:right-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        Scroll
      </motion.div>
    </section>
  );
}
