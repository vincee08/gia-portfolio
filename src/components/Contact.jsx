import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Github, Linkedin } from 'lucide-react';
import SectionReveal from './SectionReveal';

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <SectionReveal direction="right">
            <div>
              <h2 className="heading-lg">Get In Touch</h2>
              <p className="text-lg text-muted mb-10">
                Have a project in mind or just want to say hi? Feel free to reach out. 
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>

              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center text-primary-600">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Email Me</div>
                    <div className="font-semibold dark:text-white">jbuladaco88@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Location</div>
                    <div className="font-semibold dark:text-white">Tagum City, Philippines</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-500 transition-colors">
                  <Github size={20} />
                </a>
                <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-500 transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal direction="left" delay={0.2}>
            <div className="glass p-8 md:p-10 rounded-3xl shadow-xl">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 transition-all outline-none resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full py-4 rounded-xl shadow-lg shadow-primary-500/20">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
