import { motion } from 'framer-motion';
import { Calendar, Layout, BarChart3, FileText } from 'lucide-react';
import SectionReveal from './SectionReveal';

const journey = [
  {
    year: '2022',
    title: 'First Steps: Library & System Architectures',
    description: 'Designed the visual architecture and cataloging wireframes for LMS (Library Management System). Focused on database tables mapping and simple catalog screens.',
    icon: <Layout className="text-blue-500" size={24} />,
    tags: ['UI Mockup', 'Catalog Schemas', 'LMS']
  },
  {
    year: '2023',
    title: 'User-Centric Design: Geolocation & Self-Care',
    description: 'Expanded into mobile interface prototyping. Designed WellMind (a calming mental health app mockup) and NeighborMart (a local supermarket finder featuring integrated route mockups).',
    icon: <Calendar className="text-green-500" size={24} />,
    tags: ['Mobile UI', 'Figma', 'Wireframing']
  },
  {
    year: '2024',
    title: 'Logical Interfacing: Smart Farming & Healthcare',
    description: 'Designed high-fidelity mockups for SIS (Smart Irrigation System monitoring dashboard) and HABS (Hospital Appointment Booking System) to streamline doctor schedules and alert parameters.',
    icon: <FileText className="text-purple-500" size={24} />,
    tags: ['Dashboard Design', 'User Flows', 'System Logic']
  },
  {
    year: '2025 - Present',
    title: 'Capstone Focus: AquaCare Dashboard & Technical Docs',
    description: 'Serving as the lead UI/UX designer and documentarian for AquaCare, a real-time water quality monitoring system for bangus cages. Compiled SRS documents and designed the analytics viewport.',
    icon: <BarChart3 className="text-pink-500" size={24} />,
    tags: ['Data Viz', 'Capstones', 'Documentation']
  }
];

export default function Journey() {
  return (
    <section id="journey" className="section-padding bg-white dark:bg-zinc-950/20 canvas-dot-grid">
      <div className="max-w-4xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="heading-lg font-display">My Project Journey</h2>
            <p className="text-muted max-w-2xl mx-auto">
              A timeline of my growth as an information technology student, specializing in UI/UX mockup interfaces, system logic modeling, and clear project reports.
            </p>
          </div>
        </SectionReveal>

        <div className="relative border-l-2 border-zinc-200 dark:border-zinc-800 ml-4 md:ml-8 space-y-12 pb-8">
          {journey.map((item, index) => (
            <SectionReveal key={index} delay={index * 0.1}>
              <div className="relative pl-8 md:pl-12">
                {/* Dot */}
                <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-primary-500 border-4 border-white dark:border-zinc-950 shadow-sm" />
                
                {/* Year Badge */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 text-xs font-bold font-tech mb-4">
                  {item.year}
                </div>

                <div className="designer-glass p-6 md:p-8 rounded-3xl hover:border-primary-500/30 transition-colors shadow-sm text-left">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200/50 dark:border-zinc-800/50">
                      {item.icon}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold dark:text-white font-tech">
                      {item.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted mb-6 text-base md:text-lg leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-850 text-zinc-650 dark:text-zinc-400 text-xs font-medium font-tech"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
