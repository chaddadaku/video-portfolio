'use client';

import { motion } from 'framer-motion';
import { Award, Film, Heart, Zap, Target } from 'lucide-react';

const stats = [
  { value: '50+', label: 'Projects Completed', icon: Film },
  { value: '12', label: 'Awards & Selections', icon: Award },
  { value: '8+', label: 'Years Experience', icon: Target },
  { value: '100%', label: 'Client Satisfaction', icon: Heart },
];

const philosophy = [
  {
    title: 'Story First',
    description: 'Every cut serves the narrative. Technique is invisible; emotion is everything.',
    icon: Heart,
    color: '#ec4899',
  },
  {
    title: 'Rhythm & Pace',
    description: 'Editing is music. I find the natural tempo of each scene and amplify it.',
    icon: Zap,
    color: '#f97316',
  },
  {
    title: 'Collaborative Process',
    description: 'Best work emerges from dialogue. I listen, adapt, and elevate the shared vision.',
    icon: Target,
    color: '#22d3ee',
  },
  {
    title: 'Technical Excellence',
    description: 'Flawless delivery every time. Color-managed workflows, spec-compliant exports.',
    icon: Award,
    color: '#a855f7',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-1/5 via-transparent to-accent-2/5" />
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="text-gradient">About</span> Me
            </h2>
            <div className="prose prose-invert max-w-none space-y-6 text-lg leading-relaxed">
              <p>
                I&apos;m a video editor and post-production specialist with over 8 years
                crafting visual stories for brands, filmmakers, and artists worldwide.
                My work spans commercial campaigns, narrative films, music videos, and
                experimental pieces &mdash; each project a new opportunity to push creative boundaries.
              </p>
              <p>
                My approach blends technical precision with artistic intuition. I believe
                the best edits are felt, not seen &mdash; seamless transitions that guide emotion,
                pacing that breathes with the story, and color that speaks in subtext.
              </p>
              <p>
                When I&apos;m not in the timeline, you&apos;ll find me shooting analog photography,
                experimenting with generative video tools, or mentoring emerging editors
                through industry workshops and portfolio reviews.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass rounded-2xl p-6 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <stat.icon className="w-8 h-8 mx-auto mb-3" style={{ color: 'var(--accent-1)' }} />
                  <div className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-sm text-muted mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Creative Philosophy</h3>
              {philosophy.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="glass rounded-xl p-5 flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${item.color}20` }}
                    whileHover={{ scale: 1.1, rotate: 6 }}
                  >
                    <item.icon className="w-6 h-6" style={{ color: item.color }} />
                  </motion.div>
                  <div>
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-muted">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}