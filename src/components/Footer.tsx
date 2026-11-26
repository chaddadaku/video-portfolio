'use client';

import { Film, Mail, MapPin, Phone, Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = 2025;

  const footerLinks = {
    Work: [
      { label: 'All Projects', href: '#work' },
      { label: 'Commercial', href: '#work?category=Commercial' },
      { label: 'Narrative', href: '#work?category=Narrative' },
      { label: 'Music Videos', href: '#work?category=Music Video' },
    ],
    Services: [
      { label: 'Video Editing', href: '#contact' },
      { label: 'Color Grading', href: '#contact' },
      { label: 'Motion Graphics', href: '#contact' },
      { label: 'VFX Compositing', href: '#contact' },
    ],
  };

  return (
    <footer className="relative border-t border-border/50">
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center gap-2 text-xl font-bold text-gradient">
              <Film className="w-7 h-7" style={{ color: 'var(--accent-1)' }} />
              <span>Portfolio</span>
            </div>
            <p className="text-muted max-w-xs leading-relaxed">
              Crafting visual stories through the art of edit. Award-winning video editor
              specializing in commercial, narrative, and experimental work.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-1)' }} />
              <span>Available worldwide</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Work</h4>
            <ul className="space-y-3">
              {footerLinks.Work.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-muted hover:text-fg transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.Services.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-muted hover:text-fg transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="space-y-3">
              <a href="mailto:hello@editor.example" className="flex items-center gap-2 text-sm text-muted hover:text-fg transition-colors">
                <Mail className="w-4 h-4" />
                Email
              </a>
              <div className="flex items-center gap-2 text-sm text-muted">
                <MapPin className="w-4 h-4" />
                LinkedIn
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-muted">
              &copy; {currentYear} Video Editor Portfolio. Built with Next.js & Tailwind.
            </p>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1 text-sm text-muted">
                <Heart className="w-4 h-4 fill-accent-2 text-accent-2" />
                <span>Made with passion</span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="mailto:hello@editor.example"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted hover:text-fg hover:border-accent-1/50 hover:bg-accent-1/10 transition-all"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}