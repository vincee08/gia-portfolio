import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, X, Target, Lightbulb, AlertCircle } from 'lucide-react';
import SectionReveal from './SectionReveal';

const projects = [
  {
    title: 'AquaCare',
    description: 'IoT-based real-time water quality monitoring for aquatic environments.',
    problem: 'Manual monitoring is slow and prone to errors, risking aquatic life.',
    solution: 'Continuous sensor tracking with automated real-time alerts.',
    purpose: 'Reduce fish mortality through optimal water quality management.',
    tech: ['React', 'PHP', 'IoT', 'MySQL'],
    image: '/assets/aquacare_project_1777883526525.png',
    live: '#',
    github: '#'
  },
  {
    title: 'Kwentong Interaktibo',
    description: 'Gamified storytelling platform using mapping for student engagement.',
    problem: 'Traditional classroom reading often lacks student engagement.',
    solution: 'Interactive choice-based stories integrated with mapping technology.',
    purpose: 'Enhance literacy through immersive digital adventure.',
    tech: ['React', 'Framer Motion', 'Mapping', 'Node.js'],
    image: '/assets/kwentong_interaktibo_project_1777894976352.png',
    live: '#',
    github: '#'
  },
  {
    title: 'Face Recognition Attendance',
    description: 'Automated attendance tracking using AI and computer vision.',
    problem: 'Manual logging is inefficient and prone to proxy attendance.',
    solution: 'High-accuracy biometric identification and real-time logging.',
    purpose: 'Streamline administrative workflows and ensure record integrity.',
    tech: ['Python', 'AI', 'OpenCV', 'React'],
    image: '/assets/face_recognition_project_1777883765133.png',
    live: '#',
    github: '#'
  },
  {
    title: 'Hospital Management System',
    description: 'Centralized platform for managing patient records and operations.',
    problem: 'Fragmented records and inefficient scheduling in paper systems.',
    solution: 'Synchronized patient histories and doctor schedules in one portal.',
    purpose: 'Improve hospital efficiency and patient care quality.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    image: '/assets/hospital_management_project_1777883788493.png',
    live: '#',
    github: '#'
  },
  {
    title: 'Coffee Shop POS System',
    description: 'Complete sales and inventory management for retail businesses.',
    problem: 'Lack of real-time sales visibility and inventory waste.',
    solution: 'Integrated POS with automated real-time inventory tracking.',
    purpose: 'Optimize inventory and provide actionable sales insights.',
    tech: ['React', 'Node.js', 'Firebase', 'Tailwind'],
    image: '/assets/coffee_shop_project_1777883994032.png',
    live: '#',
    github: '#'
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-padding bg-slate-50 dark:bg-slate-900/30">
      <SectionReveal>
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="heading-lg">Featured Projects</h2>
          <p className="text-muted max-w-2xl mx-auto">
            Click on any project to see how I solved specific real-world problems with technical solutions.
          </p>
        </div>
      </SectionReveal>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <SectionReveal key={project.title} delay={index * 0.1}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
              onClick={() => setSelectedProject(project)}
              className="group relative glass-card rounded-3xl overflow-hidden cursor-pointer h-full"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[10px] uppercase tracking-wider font-bold text-primary-600 px-2 py-0.5 bg-primary-50 dark:bg-primary-900/30 rounded">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">{project.title}</h3>
                <p className="text-muted mb-6">
                  {project.description}
                </p>
                
                <div className="flex items-center gap-2 text-sm font-bold text-primary-600">
                  View Details <ExternalLink size={14} />
                </div>
              </div>
            </motion.div>
          </SectionReveal>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary-500 transition-colors z-10"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-2 gap-0">
                <div className="h-64 md:h-auto">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-12">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="text-xs font-bold text-primary-600 px-3 py-1 bg-primary-50 dark:bg-primary-900/30 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-8 dark:text-white">{selectedProject.title}</h3>
                  
                  <div className="space-y-8">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 shrink-0">
                        <Target size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1 dark:text-white">The Purpose</h4>
                        <p className="text-muted text-sm">{selectedProject.purpose}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 shrink-0">
                        <AlertCircle size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1 dark:text-white">The Problem</h4>
                        <p className="text-muted text-sm">{selectedProject.problem}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 shrink-0">
                        <Lightbulb size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1 dark:text-white">The Solution</h4>
                        <p className="text-muted text-sm">{selectedProject.solution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 flex gap-4">
                    <a href={selectedProject.live} className="btn-primary py-2 text-sm flex-1">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                    <a href={selectedProject.github} className="btn-secondary py-2 text-sm flex-1">
                      <Github size={16} /> GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
