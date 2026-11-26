'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  return (
    <section id="testimonials" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-1/5 via-transparent to-accent-2/5" />
      <div className="max-w-5xl mx-auto relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Trusted by <span className="text-gradient">Creative Leaders</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Words from directors, producers, and creatives {"I've"} had the privilege to collaborate with.
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="glass rounded-3xl p-8 md:p-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="flex items-center gap-1 mb-6">
                <Quote className="w-8 h-8" style={{ color: 'var(--accent-1)' }} />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent-1 text-accent-1" />
                  ))}
                </div>
              </div>

              <blockquote className="text-xl md:text-2xl leading-relaxed mb-8">
                {"“"}{testimonials[currentIndex].quote}{"”"}
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-1 to-accent-2 flex items-center justify-center font-bold text-lg">
                  {testimonials[currentIndex].author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{testimonials[currentIndex].author}</p>
                  <p className="text-sm text-muted">{testimonials[currentIndex].role}</p>
                  <p className="text-xs text-accent-1 mt-1">Project: {testimonials[currentIndex].project}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-10">
            <motion.button
              onClick={prev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:border-accent-1/50 hover:bg-accent-1/10 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === currentIndex
                      ? 'bg-accent-1 w-8'
                      : 'bg-border hover:bg-accent-1/50'
                  }`}
                  whileTap={{ scale: 1.2 }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:border-accent-1/50 hover:bg-accent-1/10 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next testimonial"
            >
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}