"use client";

import { motion } from "framer-motion";
import { copyFor } from "@/lib/site-copy";
import type { Locale } from "@/lib/stores";

const ease = [0.16, 1, 0.3, 1] as const;

export function CompanySection({ locale = "ja" }: { locale?: Locale }) {
  const copy = copyFor(locale);
  return (
    <section
      id="company"
      className="py-24 md:py-32 px-4 md:px-8 bg-background text-foreground"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mb-12 md:mb-16"
        >
          <h2 className="font-[var(--font-display)] text-5xl md:text-7xl text-foreground">
            THE <span className="text-primary neon-glow">COMPANY</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <h3 className="font-[var(--font-display)] text-3xl md:text-4xl text-foreground mb-4">
              MIMO<span className="text-primary neon-glow">$</span>A
            </h3>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              {copy.companyBody}
            </p>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="border-t border-primary/[0.12]"
          >
            {copy.companyFacts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[9rem_1fr] gap-3 sm:gap-4 border-b border-primary/[0.12] py-4"
              >
                <dt className="text-xs tracking-[0.12em] text-muted-foreground/70 pt-0.5">
                  {fact.label}
                </dt>
                <dd className="text-sm md:text-base text-foreground/90 leading-relaxed break-words">
                  {"href" in fact && fact.href ? (
                    <a
                      href={fact.href}
                      className="hover:text-primary transition-colors"
                      data-hover
                    >
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
