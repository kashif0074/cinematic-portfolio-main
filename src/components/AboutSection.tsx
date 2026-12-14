import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { animationConfig } from '../config/animationConfig';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: animationConfig.stagger.default,
      delayChildren: 0.1,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: animationConfig.durations.slow,
      ease: animationConfig.easings.luxury,
    },
  },
};

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative w-full font-sans py-24 lg:py-28 px-6 sm:px-12 lg:px-20 overflow-hidden flex items-center"
      style={{
        backgroundColor: 'var(--secondary-background)',
        color: 'var(--primary-text)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      {/* Background Glows */}
      <div
        className="absolute top-1/4 left-1/6 w-[32rem] h-[32rem] rounded-full blur-[140px] pointer-events-none opacity-40 animate-ambient-pulse"
        style={{ backgroundColor: 'var(--border-subtle)' }}
      />
      <div
        className="absolute bottom-1/6 right-1/4 w-[28rem] h-[28rem] rounded-full blur-[150px] pointer-events-none opacity-30 animate-ambient-pulse"
        style={{ backgroundColor: 'var(--border-color)', animationDelay: '3s' }}
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: animationConfig.easings.luxury }}
          className="flex items-center space-x-4 mb-10"
        >
          <span
            className="text-[11px] font-bold tracking-[0.35em] uppercase"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              color: 'var(--accent-text)',
            }}
          >
            01 / ABOUT ME
          </span>
          <div
            className="w-20 h-[2px]"
            style={{
              background: 'linear-gradient(to right, var(--accent-color), transparent)',
            }}
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col justify-center"
        >
          {/* Headline */}
          <motion.div variants={fadeUpVariants} className="relative mb-6 select-none">
            <h2
              className="text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[5.4rem] tracking-tight uppercase leading-[0.88]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span
                className="block text-transparent bg-clip-text"
                style={{
                  backgroundImage: 'linear-gradient(to bottom, var(--primary-text), var(--secondary-text))',
                }}
              >
                I DON&apos;T JUST WRITE CODE.
              </span>
              <span
                className="block text-transparent bg-clip-text"
                style={{
                  backgroundImage: 'linear-gradient(to bottom, var(--accent-secondary), var(--primary-text))',
                }}
              >
                I BUILD WHAT&apos;S NEXT.
              </span>
            </h2>
          </motion.div>

          {/* Simple, Direct About Paragraphs */}
          <motion.div
            variants={fadeUpVariants}
            className="space-y-4 text-xs sm:text-[14.5px] font-normal leading-[1.85] tracking-wide mb-7 max-w-3xl"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              color: 'var(--secondary-text)',
            }}
          >
            <p>
              I&apos;m <span className="font-bold" style={{ color: 'var(--primary-text)' }}>Kashif Shahzad</span>, an AI &amp; Full-Stack Engineer focused on building practical web applications, healthcare platforms, and multi-agent AI systems.
            </p>
            <p>
              I work across the full stack with <span className="font-semibold" style={{ color: 'var(--primary-text)' }}>Python (FastAPI, Flask, Streamlit), TypeScript, React, Next.js, Node.js, and ASP.NET Core</span>, paired with PostgreSQL, pgvector, Neo4j, Redis, SQLite, and MongoDB. From live healthcare portals and voice-enabled AI avatars to autonomous website builders, I enjoy turning complex ideas into fast, reliable products.
            </p>
          </motion.div>

          {/* Mission Quote Callout */}
          <motion.div
            variants={fadeUpVariants}
            whileHover={{ y: -3, boxShadow: '0 10px 25px -5px rgba(20,33,61,0.08)' }}
            transition={{ duration: 0.3 }}
            className="relative p-5 sm:p-6 mb-10 rounded-sm max-w-2xl shadow-xs transition-transform duration-300"
            style={{
              backgroundColor: 'var(--card-background)',
              borderLeft: '4px solid var(--accent-color)',
              borderTop: '1px solid var(--border-subtle)',
              borderRight: '1px solid var(--border-subtle)',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <p
              className="text-xs sm:text-sm font-semibold italic leading-relaxed"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: 'var(--primary-text)',
              }}
            >
              “Build clean systems, automate the hard parts, and ship software that actually solves the problem.”
            </p>
          </motion.div>

          {/* Strategic Domain Focus Metrics */}
          <motion.div
            variants={fadeUpVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 pb-2"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col cursor-default"
            >
              <span
                className="text-3xl sm:text-4xl font-light tracking-tight"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  color: 'var(--primary-text)',
                }}
              >
                AI &amp; AGENTS
              </span>
              <span
                className="text-[10.5px] font-semibold tracking-[0.2em] uppercase mt-0.5"
                style={{ color: 'var(--muted-text)' }}
              >
                LangGraph &amp; Groq
              </span>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col cursor-default"
            >
              <span
                className="text-3xl sm:text-4xl font-light tracking-tight"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  color: 'var(--accent-text)',
                }}
              >
                FULL STACK
              </span>
              <span
                className="text-[10.5px] font-semibold tracking-[0.2em] uppercase mt-0.5"
                style={{ color: 'var(--muted-text)' }}
              >
                Python &amp; Next.js
              </span>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col cursor-default"
            >
              <span
                className="text-3xl sm:text-4xl font-light tracking-tight"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  color: 'var(--primary-text)',
                }}
              >
                HEALTHCARE
              </span>
              <span
                className="text-[10.5px] font-semibold tracking-[0.2em] uppercase mt-0.5"
                style={{ color: 'var(--muted-text)' }}
              >
                RPM &amp; MIPS Tech
              </span>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col cursor-default"
            >
              <span
                className="text-3xl sm:text-4xl font-light tracking-tight"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  color: 'var(--accent-text)',
                }}
              >
                VOICE &amp; RAG
              </span>
              <span
                className="text-[10.5px] font-semibold tracking-[0.2em] uppercase mt-0.5"
                style={{ color: 'var(--muted-text)' }}
              >
                Avatars &amp; pgvector
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
