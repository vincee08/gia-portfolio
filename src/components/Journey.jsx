import { motion } from 'framer-motion';
import { Calendar, Award, Code2, Rocket } from 'lucide-react';
import SectionReveal from './SectionReveal';

const journey = [
  {
    year: '2022',
    title: 'The Beginning: BSIT Journey',
    description: 'Started BSIT. Built a Hospital Management System focusing on database design and clinical workflows.',
    icon: <Code2 className="text-blue-500" size={24} />,
    tags: ['C#', 'SQL Server', 'Desktop']
  },
  {
    year: '2023',
    title: 'Expanding Horizons: Coffee Shop POS',
    description: 'Developed a Coffee Shop POS system, enhancing skills in inventory and transaction management.',
    icon: <Award className="text-green-500" size={24} />,
    tags: ['PHP', 'MySQL', 'Web Dev']
  },
  {
    year: '2024',
    title: 'Innovation: Facial Recognition Attendance',
    description: 'Built an automated attendance system using facial recognition and computer vision for real-time tracking.',
    icon: <Rocket className="text-purple-500" size={24} />,
    tags: ['Python', 'OpenCV', 'AI']
  },
  {
    year: '2025 - Present',
    title: 'Advanced Solutions: AquaCare & Kwentong Interaktibo',
    description: 'Developing AquaCare (IoT water monitoring) and Kwentong Interaktibo (gamified storytelling for students).',
    icon: <Calendar className="text-pink-500" size={24} />,
    tags: ['React', 'IoT', 'Node.js', 'Gamification']
  }
];

export default function Journey() {
  return (
    <section id="journey" className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="heading-lg">My Project Journey</h2>
            <p className="text-muted max-w-2xl mx-auto">
              A timeline of my growth as a developer, from my first lines of code to building complex, real-world systems.
            </p>
          </div>
        </SectionReveal>

        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-8 space-y-12 pb-8">
          {journey.map((item, index) => (
            <SectionReveal key={index} delay={index * 0.1}>
              <div className="relative pl-8 md:pl-12">
                {/* Dot */}
                <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-primary-500 border-4 border-white dark:border-slate-900 shadow-sm" />
                
                {/* Year Badge */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-sm font-bold mb-4">
                  {item.year}
                </div>

                <div className="glass p-6 md:p-8 rounded-3xl hover:border-primary-500/30 transition-colors shadow-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 shadow-sm">
                      {item.icon}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted mb-6 text-lg leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-medium"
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
