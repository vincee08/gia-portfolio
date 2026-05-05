import { motion } from 'framer-motion';
import SectionReveal from './SectionReveal';

const skills = [
  {
    category: 'Frontend',
    items: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    color: 'bg-blue-500'
  },
  {
    category: 'Backend',
    items: ['PHP', 'MySQL', 'Node.js', 'APIs'],
    color: 'bg-green-500'
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'Firebase', 'Vercel', 'Postman'],
    color: 'bg-purple-500'
  },
  {
    category: 'Specializations',
    items: ['IoT', 'AI Solutions', 'Automation', 'Sensors'],
    color: 'bg-pink-500'
  }
];

export default function TechStack() {
  return (
    <section id="tech" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="heading-lg">Tech Stack</h2>
            <p className="text-muted max-w-2xl mx-auto">
              I leverage a wide range of modern technologies and tools to build high-performance 
              applications and smart systems.
            </p>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <SectionReveal key={skill.category} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="glass-card p-8 rounded-3xl h-full shadow-lg"
              >
                <div className={`w-12 h-1.5 ${skill.color} rounded-full mb-6 mx-auto md:mx-0`}></div>
                <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span 
                      key={item}
                      className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium"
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
