'use client';

import { motion } from 'framer-motion';
import { Play, Film, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-1/10 via-transparent to-accent-2/10 animate-gradient-shift" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-3/5 via-transparent to-accent-4/5" />

      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-gradient mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Sparkles className="w-4 h-4 text-accent-1" />
          <span className="text-sm font-medium text-fg/80">Video Editor & Colorist</span>
          <span className="w-px h-4 bg-border" />
          <span className="text-sm font-medium text-fg/80">Motion Designer</span>
          <span className="w-px h-4 bg-border" />
          <span className="text-sm font-medium text-fg/80">VFX Artist</span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <span className="text-gradient">Crafting</span>{' '}
          <span className="text-fg">Visual</span>{' '}
          <span className="text-accent-1">Stories</span>
          <br />
          <span className="text-fg/60 text-3xl md:text-4xl lg:text-5xl font-normal mt-2 block">
            Through the Art of Edit
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Award-winning editor specializing in commercial, narrative, and experimental work.
          Transforming raw footage into compelling visual narratives with precision pacing,
          bold color, and seamless storytelling.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.button
            className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 text-bg font-semibold text-lg overflow-hidden border-gradient"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative flex items-center gap-2">
              <Play className="w-5 h-5" />
              Watch Showreel
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-accent-2 via-accent-3 to-accent-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          <motion.button
            className="px-8 py-4 rounded-xl glass text-fg font-semibold text-lg border-border hover:border-accent-1/50 hover:bg-accent-1/10 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View Projects
          </motion.button>
        </motion.div>

        <motion.div
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-accent-1" />
            <span>50+ Projects</span>
          </div>
          <div className="w-px h-6 bg-border" />
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent-2" />
            <span>12 Awards</span>
          </div>
          <div className="w-px h-6 bg-border" />
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-accent-3" />
            <span>8 Years Exp</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="w-6 h-6 rounded-full border-2 border-accent-1/50 flex items-center justify-center"
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-accent-1"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
        <span className="text-xs text-muted uppercase tracking-widest">Scroll</span>
      </motion.div>
    </section>
  );
}