import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Magnetic } from './Magnetic';
import { animationConfig } from '../config/animationConfig';
import heroPortrait from '../assets/IMG_9554.png';

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.08,
    },
  },
};

const letterContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.038,
      delayChildren: 0.05,
    },
  },
};

const letterVariants: Variants = {
  hidden: { y: '115%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const engineerVariants: Variants = {
  hidden: { y: 32, opacity: 0, filter: 'blur(10px)' },
  visible: {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const specializationVariants: Variants = {
  hidden: { x: -36, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 22, filter: 'blur(8px)' },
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

const navItems = [
  { name: 'ABOUT', href: '#about', id: 'about' },
  { name: 'PROJECTS', href: '#work', id: 'work' },
  { name: 'SKILLS', href: '#skills', id: 'skills' },
  { name: 'EXPERIENCE', href: '#experience', id: 'experience' },
  { name: 'CONTACT', href: '#contact', id: 'contact' },
];

export const HeroSection: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isCardHovered, setIsCardHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightX = useMotionValue(200);
  const spotlightY = useMotionValue(200);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), { damping: 25, stiffness: 180 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), { damping: 25, stiffness: 180 });

  const spotlightBg = useTransform(
    [spotlightX, spotlightY],
    ([x, y]) => `radial-gradient(circle 260px at ${x}px ${y}px, rgba(255,255,255,0.7), var(--accent-light), transparent 80%)`
  );

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    spotlightX.set(e.clientX - rect.left);
    spotlightY.set(e.clientY - rect.top);
  };

  const handleCardMouseLeave = () => {
    setIsCardHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // High-precision scroll-based active section detection
  useEffect(() => {
    const updateActiveSection = () => {
      if (window.scrollY < 220) {
        setActiveSection('');
        return;
      }

      const viewportAnchor = window.innerHeight * 0.35;
      let currentSection = '';

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportAnchor && rect.bottom >= viewportAnchor) {
            currentSection = item.id;
            break;
          }
        }
      }

      // If scrolled near page bottom, ensure contact is active
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (isBottom) {
        currentSection = 'contact';
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <section 
      className="relative w-full min-h-screen overflow-hidden font-sans flex flex-col justify-between"
      style={{
        backgroundColor: 'var(--primary-background)',
        color: 'var(--primary-text)',
      }}
    >
      {/* Subtle Studio Ambient Glows */}
      <div
        className="absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full blur-[160px] pointer-events-none opacity-25"
        style={{ backgroundColor: 'var(--accent-color)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full blur-[160px] pointer-events-none opacity-20"
        style={{ backgroundColor: 'var(--accent-secondary)' }}
      />
      {/* ================= 1. TOP NAVIGATION BAR ================= */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-30 flex items-center justify-between w-full px-4 sm:px-10 lg:px-16 pt-5 sm:pt-6 pb-2 pointer-events-auto"
      >
        <Magnetic strength={0.2}>
          <a
            href="#"
            data-cursor="pointer"
            className="text-[11px] sm:text-sm font-bold tracking-[0.2em] sm:tracking-[0.35em] uppercase hover:opacity-75 transition-opacity inline-block whitespace-nowrap"
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: 'var(--primary-text)',
            }}
          >
            KASHIF SHAHZAD .
          </a>
        </Magnetic>

        {/* Desktop Navigation Links with Active Indicator */}
        <nav
          className="hidden md:flex items-center space-x-8 lg:space-x-10 text-[11px] tracking-[0.28em] font-semibold uppercase absolute left-1/2 -translate-x-1/2"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.name}
                href={item.href}
                data-cursor="pointer"
                className="relative group py-1 transition-colors duration-300"
                style={{
                  color: isActive ? 'var(--primary-text)' : 'var(--muted-text)',
                  fontWeight: isActive ? 700 : 600,
                }}
              >
                {item.name}
                {/* Active Indicator Underline */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: 'var(--accent-color)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {/* Hover Underline if not active */}
                {!isActive && (
                  <span 
                    className="absolute bottom-0 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                    style={{ backgroundColor: 'var(--accent-color)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action Items: Let's Talk CTA & Mobile Hamburger */}
        <div className="flex items-center space-x-2.5 sm:space-x-3">
          <Magnetic strength={0.3}>
            <a
              href="#contact"
              data-cursor="magnetic"
              className="group flex items-center space-x-1.5 sm:space-x-2 text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.24em] font-semibold uppercase py-2 sm:py-2.5 px-3 sm:px-6 transition-all duration-300 shadow-xs rounded-sm hover:shadow-md whitespace-nowrap"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                border: '1px solid var(--button-border)',
                backgroundColor: 'var(--button-secondary)',
                color: 'var(--button-secondary-text)',
              }}
            >
              <span>LET&apos;S TALK</span>
              <span className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-xs">
                ↗
              </span>
            </a>
          </Magnetic>

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-cursor="pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="md:hidden p-2.5 rounded-sm border transition-colors cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--card-background)',
              color: 'var(--primary-text)',
            }}
          >
            {isMobileMenuOpen ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Tap backdrop to close */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
                aria-hidden="true"
              />
              <motion.div
                id="mobile-nav-menu"
                role="navigation"
                aria-label="Mobile Navigation"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 right-0 mx-4 sm:mx-6 mt-2 p-5 rounded-md shadow-2xl md:hidden z-50 flex flex-col space-y-4"
                style={{
                  backgroundColor: 'var(--card-background)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-xs font-semibold tracking-[0.25em] uppercase py-2.5 px-3 rounded hover:bg-black/5 transition-colors min-h-[44px] flex items-center"
                    style={{
                      color: activeSection === item.id ? 'var(--accent-color)' : 'var(--primary-text)',
                    }}
                  >
                    {item.name}
                  </a>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ================= 2. MAIN HERO LAYOUT ================= */}
      <div className="relative z-20 flex-1 w-full flex items-center">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center px-6 sm:px-12 lg:px-16 py-8 sm:py-10 md:py-12 z-20">
          {/* ================= LEFT-SIDE CONTENT CONTAINER ================= */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 w-full max-w-2xl flex flex-col justify-center items-start text-left"
          >
            {/* Massive Condensed Headline with 5 Combined Animation Techniques */}
            <div className="relative mb-3 sm:mb-4 select-none">
              <h1
                className="text-[2.7rem] sm:text-6xl md:text-[4rem] lg:text-[4.8rem] xl:text-[5.5rem] tracking-tight uppercase leading-[0.88]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {/* Line 1: AI & FULL STACK (Character-by-character reveal from below) */}
                <motion.span
                  variants={letterContainerVariants}
                  className="block leading-[0.9] mb-1 sm:mb-2 overflow-hidden"
                >
                  {["AI", "&", "FULL", "STACK"].map((word, wIdx) => (
                    <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.28em] overflow-hidden">
                      {word.split("").map((char, cIdx) => (
                        <motion.span
                          key={cIdx}
                          variants={letterVariants}
                          className="inline-block text-transparent bg-clip-text"
                          style={{
                            backgroundImage: 'linear-gradient(to bottom, var(--primary-text), var(--secondary-text))',
                          }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                  ))}
                </motion.span>

                {/* Line 2: ENGINEER (Vertical upward reveal + blur-to-sharp + slow traveling blue gradient) */}
                <motion.span
                  variants={engineerVariants}
                  className="block text-transparent bg-clip-text animate-gradient-travel select-none overflow-hidden"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg, #14213D 0%, #2563EB 28%, #0D9488 50%, #2563EB 72%, #14213D 100%)',
                    backgroundSize: '250% 100%',
                  }}
                >
                  ENGINEER
                </motion.span>
              </h1>
            </div>

            {/* Specialization Line: Horizontal slide-in from the left */}
            <motion.div variants={specializationVariants} className="mb-3 sm:mb-4">
              <p
                className="text-[10px] sm:text-[11px] md:text-xs font-bold tracking-[0.22em] sm:tracking-[0.26em] uppercase flex items-center flex-wrap gap-y-1"
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  color: 'var(--accent-text)',
                }}
              >
                <span>LLM &amp; AGENTS</span>
                <span className="opacity-40 mx-2">•</span>
                <span>CLOUD &amp; SYSTEM DESIGN</span>
              </p>
            </motion.div>

            {/* Description */}
            <motion.div
              variants={fadeUpVariants}
              className="text-xs sm:text-[13.5px] md:text-[14.5px] font-normal leading-[1.75] tracking-wide max-w-xl mb-6 sm:mb-7"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                color: 'var(--secondary-text)',
              }}
            >
              <p>
                Building multi-agent AI systems, healthcare platforms, and scalable full-stack web apps with Python, TypeScript, React, and Next.js.
              </p>
            </motion.div>

            {/* CTA Buttons with Magnetic Attraction */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-wrap items-center gap-3.5 sm:gap-5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {/* Explore My Work CTA */}
              <Magnetic strength={0.28}>
                <motion.a
                  href="#work"
                  data-cursor="magnetic"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative inline-flex items-center space-x-2.5 px-5 sm:px-6 py-3 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 shadow-md rounded-sm overflow-hidden"
                  style={{
                    backgroundColor: 'var(--button-primary)',
                    color: 'var(--button-text)',
                    border: '1px solid var(--button-border)',
                  }}
                >
                  <span className="relative z-10">EXPLORE MY WORK</span>
                  <span className="relative z-10 transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-xs">
                    ↗
                  </span>
                  {/* Subtle shine on hover */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </motion.a>
              </Magnetic>

              {/* Download Resume Button */}
              <Magnetic strength={0.28}>
                <motion.a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="magnetic"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative inline-flex items-center space-x-2 px-5 sm:px-6 py-3 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 shadow-xs rounded-sm hover:shadow-md"
                  style={{
                    backgroundColor: 'var(--button-secondary)',
                    color: 'var(--button-secondary-text)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <span>DOWNLOAD RESUME</span>
                  <span className="transform transition-transform duration-300 group-hover:translate-y-1 text-xs">
                    ↓
                  </span>
                </motion.a>
              </Magnetic>
            </motion.div>

            {/* Compact Key Proof Strip */}
            <motion.div
              variants={fadeUpVariants}
              className="mt-7 sm:mt-8 pt-5 sm:pt-6 w-full max-w-lg grid grid-cols-3 gap-3 sm:gap-6"
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              <div>
                <span
                  className="block text-xl sm:text-2xl md:text-3xl leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", color: 'var(--primary-text)' }}
                >
                  8+ PROJECTS
                </span>
                <span
                  className="text-[8.5px] sm:text-[9.5px] font-mono tracking-[0.14em] sm:tracking-[0.18em] uppercase"
                  style={{ color: 'var(--muted-text)' }}
                >
                  Live &amp; Production
                </span>
              </div>
              <div>
                <span
                  className="block text-xl sm:text-2xl md:text-3xl leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", color: 'var(--accent-text)' }}
                >
                  MULTI-AGENT
                </span>
                <span
                  className="text-[8.5px] sm:text-[9.5px] font-mono tracking-[0.14em] sm:tracking-[0.18em] uppercase"
                  style={{ color: 'var(--muted-text)' }}
                >
                  LangGraph &amp; Groq
                </span>
              </div>
              <div>
                <span
                  className="block text-xl sm:text-2xl md:text-3xl leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", color: 'var(--primary-text)' }}
                >
                  FULL-STACK
                </span>
                <span
                  className="text-[8.5px] sm:text-[9.5px] font-mono tracking-[0.14em] sm:tracking-[0.18em] uppercase"
                  style={{ color: 'var(--muted-text)' }}
                >
                  Python &amp; Next.js
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* ================= RIGHT-SIDE PORTRAIT FRAME ================= */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative perspective-[1400px]">
            <div
              className="absolute -inset-6 blur-2xl rounded-3xl pointer-events-none opacity-45"
              style={{ backgroundColor: 'var(--border-subtle)' }}
            />

            <motion.div
              ref={cardRef}
              data-cursor="view"
              onMouseMove={handleCardMouseMove}
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={handleCardMouseLeave}
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.0, ease: animationConfig.easings.luxury }}
              className="relative p-3 sm:p-3.5 rounded-sm shadow-md cursor-pointer group transition-all duration-500"
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                backgroundColor: 'var(--card-background)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div
                className="relative overflow-hidden w-[260px] sm:w-[320px] lg:w-[350px] aspect-[4/5] rounded-sm"
                style={{ backgroundColor: 'var(--card-subtle-background)' }}
              >
                <img
                  src={heroPortrait}
                  alt="Kashif Shahzad"
                  className="w-full h-full object-cover object-top filter brightness-[0.98] contrast-[1.04] transition-all duration-700 ease-out group-hover:scale-[1.03]"
                />

                <motion.div
                  className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-300"
                  style={{
                    background: spotlightBg,
                    opacity: isCardHovered ? 1 : 0,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 right-4 z-20 select-none">
                  <span
                    className="text-3xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] transition-colors duration-300"
                    style={{
                      fontFamily: "'Herr Von Muellerhoff', cursive",
                      color: 'var(--primary-background)',
                    }}
                  >
                    Kashif Shahzad
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Scroll Indicator */}
      <div className="relative z-20 flex justify-center pb-5 pt-2">
        <a
          href="#about"
          data-cursor="pointer"
          className="group inline-flex flex-col items-center space-y-1.5 text-[9.5px] font-mono tracking-[0.28em] uppercase transition-opacity hover:opacity-100 opacity-70"
          style={{ color: 'var(--muted-text)' }}
        >
          <span>SCROLL</span>
          <span className="w-[1px] h-4 bg-current transition-transform duration-300 group-hover:translate-y-1" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
