import { motion } from 'framer-motion';
import SectionReveal from './SectionReveal';

const skills = [
  {
    category: 'Design & Prototyping',
    items: ['Figma', 'Canva', 'Wireframing', 'Color Theory', 'Layout Systems'],
    color: 'bg-primary-500',
    badgeClass: 'bg-primary-50 text-primary-800 dark:bg-primary-950/40 dark:text-primary-300 border border-primary-250/20'
  },
  {
    category: 'Data & Analytics',
    items: ['SQL / MySQL', 'MS Excel', 'Google Sheets', 'Data Visualization', 'Logic Modeling'],
    color: 'bg-tealblue-500',
    badgeClass: 'bg-tealblue-50 text-tealblue-800 dark:bg-tealblue-950/40 dark:text-tealblue-300 border border-tealblue-250/20'
  },
  {
    category: 'Documentation & Tools',
    items: ['Git / GitHub', 'Technical Writing', 'System Flowcharts', 'SRS Drafting', 'Markdown'],
    color: 'bg-pinky-500',
    badgeClass: 'bg-pinky-50 text-pinky-800 dark:bg-pinky-950/40 dark:text-pinky-300 border border-pinky-250/20'
  },
  {
    category: 'BSIT Core Tech',
    items: ['HTML5 / CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Vite'],
    color: 'bg-accent-500',
    badgeClass: 'bg-accent-100 text-accent-850 dark:bg-accent-950/40 dark:text-accent-300 border border-accent-250/20'
  }
];

export default function TechStack() {
  return (
    <section id="tech" className="section-padding bg-zinc-50 dark:bg-zinc-900/10 canvas-dot-grid">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="heading-lg font-display">Tech & Tool Stack</h2>
            <p className="text-muted max-w-2xl mx-auto">
              I utilize a structured toolkit of design prototyping software, quantitative analysis tools, documentation methods, and core web tech to deliver comprehensive system blueprints.
            </p>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <SectionReveal key={skill.category} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="glass-card p-8 rounded-3xl h-full shadow-sm text-left border border-zinc-200/50 dark:border-zinc-800/50"
              >
                <div className={`w-12 h-1.5 ${skill.color} rounded-full mb-6`}></div>
                <h3 className="text-xl font-bold mb-6 text-zinc-950 dark:text-zinc-50 font-tech">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span 
                      key={item}
                      className={`px-3 py-1 text-xs font-semibold font-tech rounded-lg ${skill.badgeClass}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
