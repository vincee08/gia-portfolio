import { motion } from 'framer-motion';
import { CheckCircle2, Layout, BarChart2, FileEdit, HelpCircle } from 'lucide-react';
import SectionReveal from './SectionReveal';

const stats = [
  { label: 'BSIT Year', value: '4th' },
  { label: 'Mockup Designs', value: '12+' },
  { label: 'Data Projects', value: '6+' },
];

const points = [
  'Creating interactive mockup screens and UI/UX structures.',
  'Compiling detailed system specifications and flow documentation.',
  'Conducting data analysis and dashboard metric visualizations.',
  'Designing clean, accessible layouts that simplify complex systems.'
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-zinc-50 dark:bg-zinc-900/10 canvas-dot-grid">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 text-left">
              <h2 className="heading-lg font-display">About Me</h2>
              <p className="text-lg text-muted">
                I am a 4th-year BSIT student with a strong passion for designing intuitive system mockups, structuring clean technical documentation, and translating complex user flows into beautiful visual models.
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                My work balances creative UI/UX prototyping with the logical structure of database design and system analytics. I ensure every component in a system has clear documentation, clean aesthetics, and data-driven reasoning.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-tech">
                {points.map((point, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <CheckCircle2 className="text-primary-500 mt-1 flex-shrink-0" size={18} />
                    <span className="text-zinc-800 dark:text-zinc-200">{point}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-200 dark:border-zinc-800 font-tech">
                {stats.map((stat, index) => {
                  const colors = ['text-primary-500', 'text-pinky-500', 'text-tealblue-500'];
                  return (
                    <div key={index}>
                      <div className={`text-3xl font-extrabold ${colors[index]} mb-1`}>{stat.value}</div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold tracking-wider uppercase">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 designer-glass rounded-3xl flex flex-col items-center justify-center p-6 text-center shadow-sm">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-950/30 rounded-2xl flex items-center justify-center text-primary-500 mb-4">
                    <Layout size={24} />
                  </div>
                  <h3 className="font-tech font-bold text-zinc-950 dark:text-zinc-50">UI/UX Design</h3>
                </div>
                <div className="h-64 designer-glass rounded-3xl flex flex-col items-center justify-center p-6 text-center shadow-sm">
                  <div className="w-12 h-12 bg-tealblue-100 dark:bg-tealblue-950/30 rounded-2xl flex items-center justify-center text-tealblue-500 mb-4">
                    <BarChart2 size={24} />
                  </div>
                  <h3 className="font-tech font-bold text-zinc-950 dark:text-zinc-50">Data Analytics</h3>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="h-64 designer-glass rounded-3xl flex flex-col items-center justify-center p-6 text-center shadow-sm">
                  <div className="w-12 h-12 bg-pinky-100 dark:bg-pinky-950/30 rounded-2xl flex items-center justify-center text-pinky-500 mb-4">
                    <FileEdit size={24} />
                  </div>
                  <h3 className="font-tech font-bold text-zinc-950 dark:text-zinc-50">Documentarian</h3>
                </div>
                <div className="h-48 designer-glass rounded-3xl flex flex-col items-center justify-center p-6 text-center shadow-sm">
                  <div className="w-12 h-12 bg-accent-100 dark:bg-accent-950/30 rounded-2xl flex items-center justify-center text-accent-500 mb-4">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="font-tech font-bold text-zinc-950 dark:text-zinc-50">System Logic</h3>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
