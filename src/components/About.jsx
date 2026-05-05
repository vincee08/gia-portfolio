import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionReveal from './SectionReveal';

const stats = [
  { label: 'Years Experience', value: '3+' },
  { label: 'Work Flexibility', value: '100%' },
  { label: 'Clients', value: '10+' },
];

const points = [
  'Full-stack development with a focus on React and PHP.',
  'Specialized in IoT systems and real-time monitoring.',
  'Expertise in integrating AI and automation workflows.',
  'Committed to writing clean, maintainable, and efficient code.'
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="heading-lg">About Me</h2>
              <p className="text-lg text-muted">
                I am a Full-Stack Developer dedicated to building scalable systems that solve real-world problems and optimize operations.
              </p>
              <p className="text-muted">
                Specializing in end-to-end solutions, I bridge the gap between responsive user interfaces and robust architectures, including IoT and AI integrations.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {points.map((point, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <CheckCircle2 className="text-primary-500 mt-1 flex-shrink-0" size={18} />
                    <span className="text-slate-700 dark:text-slate-300">{point}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-100 dark:border-slate-800">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="text-3xl font-bold text-primary-600 mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 glass rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-lg">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center text-primary-600 mb-4">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="font-semibold dark:text-white">Reliable</h3>
                </div>
                <div className="h-64 glass rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-lg">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600 mb-4">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="font-semibold dark:text-white">Innovative</h3>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="h-64 glass rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-lg">
                  <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center text-pink-600 mb-4">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="font-semibold dark:text-white">Efficient</h3>
                </div>
                <div className="h-48 glass rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-lg">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 mb-4">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="font-semibold dark:text-white">Scalable</h3>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
