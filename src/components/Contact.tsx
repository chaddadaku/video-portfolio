'use client';

import { motion } from 'framer-motion';
import { Mail, Send, MapPin, Phone, User } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('sent');
    setFormData({ name: '', email: '', project: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  const contacts = [
    { icon: Mail, label: 'Email', value: 'hello@editor.example', href: 'mailto:hello@editor.example' },
    { icon: User, label: 'Contact', value: 'hi@editor.example', href: 'mailto:hi@editor.example' },
  ];

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-3/5 via-transparent to-accent-4/5" />
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Let&apos;s <span className="text-gradient">Create Together</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Have a project in mind? I&apos;d love to hear about it. Whether it&apos;s a commercial campaign,
            narrative film, or experimental piece — let&apos;s make something remarkable.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
              <div className="space-y-6">
                {contacts.map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    className="flex items-center gap-4 p-4 rounded-xl glass hover:border-accent-1/50 hover:bg-accent-1/10 transition-all group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <motion.div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: 'var(--accent-1)', color: 'var(--bg)' }}
                      whileHover={{ scale: 1.1, rotate: 6 }}
                    >
                      <contact.icon className="w-5 h-5" />
                    </motion.div>
                    <div>
                      <p className="text-sm text-muted">{contact.label}</p>
                      <p className="font-medium group-hover:text-accent-1 transition-colors">{contact.value}</p>
                    </div>
                  </a>
                ))}
                <div className="pt-4 space-y-3">
                  <div className="text-xs text-muted">Connect on:</div>
                  <div className="flex gap-3 text-sm">
                    <a href="https://linkedin.com/in/videoeditor" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent-1 transition-colors">LinkedIn</a>
                    <a href="https://instagram.com/videoeditor" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent-1 transition-colors">Instagram</a>
                    <a href="https://twitter.com/videoeditor" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent-1 transition-colors">Twitter</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Availability</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl" style={{ backgroundColor: 'var(--accent-1)/10' }}>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--accent-1)' }} />
                  <span>Open for freelance & contract work</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl glass">
                  <MapPin className="w-5 h-5 text-muted" />
                  <span>Remote worldwide / Based in Los Angeles</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl glass">
                  <Phone className="w-5 h-5 text-muted" />
                  <span>Typical response: &lt;24 hours</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-bg border border-border focus:border-accent-1 focus:outline-none focus:ring-2 focus:ring-accent-1/20 transition-all"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-bg border border-border focus:border-accent-1 focus:outline-none focus:ring-2 focus:ring-accent-1/20 transition-all"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="project" className="block text-sm font-medium mb-2">
                  Project Type
                </label>
                <select
                  id="project"
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-bg border border-border focus:border-accent-1 focus:outline-none focus:ring-2 focus:ring-accent-1/20 transition-all"
                  required
                >
                  <option value="">Select project type</option>
                  <option value="commercial">Commercial / Brand Film</option>
                  <option value="narrative">Narrative / Short Film</option>
                  <option value="music">Music Video</option>
                  <option value="documentary">Documentary</option>
                  <option value="social">Social Media Content</option>
                  <option value="experimental">Experimental / Art</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Project Details
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-bg border border-border focus:border-accent-1 focus:outline-none focus:ring-2 focus:ring-accent-1/20 transition-all resize-none"
                  placeholder="Tell me about your project: timeline, budget range, creative goals, deliverables..."
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={status !== 'idle'}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 text-bg font-semibold text-lg flex items-center justify-center gap-2 border-gradient overflow-hidden"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {status === 'sending' ? (
                  <>
                    <motion.div className="w-5 h-5 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                    Sending...
                  </>
                ) : status === 'sent' ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5" />
                  </>
                )}
              </motion.button>

              <p className="text-xs text-muted text-center">
                By submitting, you agree to our privacy policy. No spam, ever.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}