'use client';

import { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills } from '@/lib/data';
import { ChevronRight } from 'lucide-react';

const SkillBar = memo(function SkillBar({
  name,
  level,
  tools,
  color,
  index,
}: {
  name: string;
  level: number;
  tools: string[];
  color: string;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      className="group glass rounded-xl p-5 overflow-hidden"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      layout
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <motion.div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${color}20` }}
            whileHover={{ rotate: 12, scale: 1.1 }}
          >
            <ChevronRight className="w-5 h-5" style={{ color }} />
          </motion.div>
          <h3 className="font-semibold text-lg">{name}</h3>
        </div>
        <motion.button
          className="p-1 rounded-lg hover:bg-fg/5 transition-colors"
          onClick={() => setExpanded(!expanded)}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight
            className={`w-5 h-5 text-muted transition-transform ${expanded ? 'rotate-90' : ''}`}
          />
        </motion.button>
      </div>

      <div className="relative h-2 bg-border rounded-full overflow-hidden mb-3">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: index * 0.1 + 0.3, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
        <span
          className="absolute right-0 top-3 text-xs font-mono font-bold"
          style={{ color }}
        >
          {level}%
        </span>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-border/50">
              {tools.map((tool) => (
                <motion.span
                  key={tool}
                  className="px-3 py-1 rounded-full text-xs font-medium border"
                  style={{ borderColor: `${color}40`, color }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});

export default function Skills() {
  const accentColors = ['#f97316', '#ec4899', '#22d3ee', '#a855f7', '#f97316', '#ec4899'];

  return (
    <section id="skills" className="py-24 px-6 bg-gradient-to-b from-transparent via-accent-1/5 to-transparent">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Mastering the tools that bring stories to life. Constantly evolving
            with industry standards and emerging technologies.
          </p>
        </motion.div>

        <div className="space-y-4">
          {skills.map((skill, index) => (
            <SkillBar
              key={skill.name}
              {...skill}
              color={accentColors[index]}
              index={index}
            />
          ))}
        </div>

        <motion.div
          className="mt-16 glass rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-4">Always Learning</h3>
          <p className="text-muted mb-6 max-w-xl mx-auto">
            Currently exploring: Houdini for procedural VFX, Unreal Engine for
            virtual production, and AI-assisted editing workflows.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {['Houdini', 'Unreal Engine', 'Runway Gen-3', 'DaVinci 19', 'Frame.io'].map((tool) => (
              <span key={tool} className="px-4 py-2 rounded-full border border-border text-sm text-muted hover:border-accent-1 hover:text-accent-1 transition-colors">
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}