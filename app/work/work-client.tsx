"use client";

import { motion } from "framer-motion";
import { WavySeparator } from "@/components/shared/wavy-separator";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Mail } from "lucide-react";

const workExperiences = [
  {
    company: "Wubbie Studio",
    role: "Marketing Engineer & Founder",
    period: "Present",
    description: (
      <>
        I run{" "}
        <a
          href="https://wubbiestudio.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="opacity-80 hover:opacity-100 transition-opacity underline decoration-foreground/30 underline-offset-2"
        >
          Wubbie Studio
        </a>{" "}
        from London, working with startups on marketing, growth, and digital
        experiences.
      </>
    ),
    achievements: [
      "Marketing and growth systems.",
      "Digital experiences.",
      "Community and internet culture projects.",
    ],
  },
];

export function WorkClient() {
  return (
    <main>
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-12"
      >
        <p className="text-[15px] leading-relaxed opacity-80">
          On a mission to create impactful applications that engage users and
          drive value for businesses. Here&apos;s a summary of my journey so
          far.
        </p>
      </motion.header>

      <WavySeparator />

      <section>
        {workExperiences.map((experience, index) => (
          <motion.article
            key={experience.company}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="py-8 border-b border-foreground/10 last:border-0"
          >
            <header className="mb-6">
              <h2 className="font-medium text-xl mb-2 tracking-tight">
                {experience.company}
              </h2>
              <div className="flex items-center gap-2 text-[13px] opacity-50 tracking-tight">
                <span>{experience.role}</span>
                <span>·</span>
                <time>{experience.period}</time>
              </div>
            </header>

            <p className="text-[15px] leading-relaxed opacity-80 mb-6">
              {experience.description}
            </p>

            <ul className="text-[15px] leading-relaxed opacity-80 space-y-2">
              {experience.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start">
                  <span className="mr-2 opacity-40">—</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </section>

      <WavySeparator />

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: workExperiences.length * 0.1 }}
        className="py-8"
      >
        <header className="mb-6">
          <h2 className="font-medium text-xl mb-2 tracking-tight">
            Work With Wubbie Studio
          </h2>
        </header>

        <p className="text-[15px] leading-relaxed opacity-80 mb-6">
          Building or growing a startup? At Wubbie Studio, we work with startups
          on marketing, growth, and digital experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            asChild
            variant="default"
            className="w-full sm:w-auto justify-center sm:justify-start h-[52px] px-5 tracking-[-0.1px]"
          >
            <Link
              href="https://wubbiestudio.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Wubbie Studio
            </Link>
          </Button>
          <Button
            asChild
            variant="default"
            className="w-full sm:w-auto justify-center sm:justify-start gap-2 h-[52px] px-5 bg-[#f5f5f5] text-[#262626] tracking-[-0.1px] border border-neutral-200 hover:opacity-90 hover:bg-[#ebebeb]"
          >
            <Link
              href="mailto:sefa@wubbiestudio.com"
              className="flex items-center gap-2"
            >
              <Mail size={18} />
              <span>Email</span>
            </Link>
          </Button>
        </div>
      </motion.section>
    </main>
  );
}
