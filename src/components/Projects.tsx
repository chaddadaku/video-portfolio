'use client';

import { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ExternalLink, Film, Clock, Calendar, Tag, MapPin } from 'lucide-react';
import { projects, categories, type Project } from '@/lib/data';

const ProjectCard = memo(function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      className="group relative glass rounded-2xl overflow-hidden cursor-pointer"
      whileHover={{ y: -8, boxShadow: '0 30px 60px -10px rgba(0,0,0,0.4)' }}
      transition={{ duration: 0.3 }}
      layout
    >
      <div className="relative aspect-video overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br"
          style={{ background: `linear-gradient(135deg, ${project.color}20, ${project.color}00)` }}
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.button
            className="w-16 h-16 rounded-full bg-bg/90 backdrop-blur flex items-center justify-center border border-border/50"
            whileHover={{ scale: 1.1, backgroundColor: 'var(--accent-1)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Play className="w-6 h-6 text-fg ml-1" />
          </motion.button>
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent"
        />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <span
            className="px-3 py-1 rounded-full text-xs font-medium"
            style={{ backgroundColor: `${project.color}30`, color: project.color }}
          >
            {project.category}
          </span>
          <span className="px-3 py-1 rounded-full bg-bg/80 backdrop-blur text-xs font-mono text-muted">
            {project.duration}
          </span>
        </div>
        <div className="absolute top-4 left-4">
          <span className="px-2 py-1 rounded text-xs font-bold" style={{ backgroundColor: project.color, color: '#000' }}>
            {project.year}
          </span>
        </div>
        <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-accent-1/10 via-transparent to-accent-2/10" />
      </div>

      <div className="p-5 space-y-3">
        <h3 className="text-xl font-bold group-hover:text-accent-1 transition-colors">{project.title}</h3>
        <p className="text-sm text-muted line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.role.slice(0, 3).map((role) => (
            <span key={role} className="px-2 py-0.5 rounded text-xs bg-border text-muted">
              {role}
            </span>
          ))}
        </div>
        <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs text-muted">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {project.year}
          </span>
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-accent-1 transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Watch
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
});

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Selected <span className="text-gradient">Work</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl">
            A curated collection of commercial, narrative, and experimental projects.
            Each piece represents a unique creative challenge and storytelling approach.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-2 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-accent-1 to-accent-2 text-bg shadow-lg shadow-accent-1/30'
                  : 'glass text-muted hover:text-fg hover:border-accent-1/50'
              }`}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              layout
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className={viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <motion.div
            className="text-center py-16 glass rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Film className="w-12 h-12 mx-auto text-muted mb-4" />
            <h3 className="text-xl font-semibold mb-2">No projects in this category</h3>
            <p className="text-muted">Check back soon for new work in {activeCategory.toLowerCase()}.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}