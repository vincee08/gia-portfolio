import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Github, Linkedin } from 'lucide-react';
import SectionReveal from './SectionReveal';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white dark:bg-zinc-950/20 canvas-dot-grid">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <SectionReveal direction="right">
            <div className="text-left">
              <h2 className="heading-lg font-display">Get In Touch</h2>
              <p className="text-lg text-muted mb-10">
                Have a system project that needs high-fidelity mockups, structured database flowcharts, or comprehensive technical documentation? Feel free to reach out. I am always open to discussing new academic and system designs.
              </p>

              <div className="space-y-6 mb-12 font-tech">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-950/30 rounded-2xl flex items-center justify-center text-primary-600 border border-primary-200/20">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold uppercase tracking-wider">Email Me</div>
                    <div className="font-bold text-zinc-950 dark:text-zinc-50">giacelocia.academic@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-950/30 rounded-2xl flex items-center justify-center text-purple-600 border border-purple-200/20">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold uppercase tracking-wider">Location</div>
                    <div className="font-bold text-zinc-950 dark:text-zinc-50">Davao del Norte, Philippines</div>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal direction="left" delay={0.2}>
            <div className="designer-glass p-8 md:p-10 rounded-3xl shadow-sm text-left">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6 font-tech">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>
                <div className="font-tech">
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:ring-2 focus:ring-primary-500 transition-all outline-none resize-none"
                    placeholder="Describe your system project scope..."
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full py-4 rounded-xl shadow-sm">
                  Send Inquiry <Send size={18} />
                </button>
              </form>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
