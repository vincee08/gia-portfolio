import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Target, AlertCircle, Lightbulb, Grid, FileText, BarChart3, ExternalLink } from 'lucide-react';
import SectionReveal from './SectionReveal';

const projects = [
  {
    title: 'AquaCare',
    description: 'A web-based water quality monitoring mockup for bangus fish cages, featuring visual parameters (pH, temperature, dissolved oxygen) and instant caretakers alerts.',
    problem: 'Unmonitored environmental changes in marine cages cause massive bangus die-offs before fish caretakers notice issues.',
    solution: 'A high-fidelity dashboard mockup mapping color-coded sensor statuses, historical chart overlays, and responsive alarm logs.',
    purpose: 'Provide aquaculture operators with immediate visual warning systems to maintain optimal conditions and reduce mortality.',
    tech: ['Figma Prototyping', 'Information Architecture', 'Data Dashboard Design'],
    image: '/assets/aquacare.png',
    canvasSize: '1440 x 900 px',
    flow: 'Sensor Input -> UI Data Visualization -> Alarm Threshold Trigger -> Email/SMS Notification'
  },
  {
    title: 'WellMind',
    description: 'A student-centric mental health and self-care app mockup designed with soothing color psychology and accessible wellness tools.',
    problem: 'College students face mounting academic pressure but lack a simple, private way to track moods or seek anonymous support.',
    solution: 'A calming mobile app wireframe displaying mood tracking diaries, guided breathing exercises, and secure counselor booking queues.',
    purpose: 'Reduce the barrier to mental health support for students through an intuitive, comforting, and supportive design.',
    tech: ['Mobile UI/UX', 'Color Psychology', 'User Persona Research'],
    image: '/assets/wellmind.png',
    canvasSize: '390 x 844 px',
    flow: 'Mood Input -> Personalized Suggestion -> Counselor Match -> Session Scheduled'
  },
  {
    title: 'Smart Irrigation System (SIS)',
    description: 'A tablet-focused farm dashboard mockup that models automated watering valves, soil moisture graphs, and local weather feeds.',
    problem: 'Manual watering schedules lead to crop damage, localized soil erosion, and substantial water waste in agricultural plots.',
    solution: 'An interactive operational center mockup showing soil hydration zones, weather forecasts, and automation schedules.',
    purpose: 'Empower farmers to automate water conservation and maximize crop health through clear visualization of soil metrics.',
    tech: ['Dashboard Mockup', 'IoT UI Design', 'System Flowcharts'],
    image: '/assets/SIS.png',
    canvasSize: '1024 x 768 px',
    flow: 'Moisture Sensor Log -> Valve Status Display -> Automated Override Toggle -> Usage Summary Chart'
  },
  {
    title: 'NeighborMart',
    description: 'A geolocation-based retail app mockup designed to help neighborhood residents find the nearest supermarkets and check current stock.',
    problem: 'Residents waste travel time and transit costs traveling to supermarkets only to find specific household products out of stock.',
    solution: 'A clean mobile mockup interface displaying supermarket location lists, live item inventory tags, and travel route recommendations.',
    purpose: 'Enable neighborhood shoppers to locate grocery items nearby, reducing shopping friction and travel times.',
    tech: ['Mobile UI/UX', 'Map Integration UI', 'User Flow Mapping'],
    image: '/assets/neighbormart.png',
    canvasSize: '390 x 844 px',
    flow: 'Item Search -> Map Store Pin -> Stock Verification -> Directions Routing'
  },
  {
    title: 'Library Management System (LMS)',
    description: 'A web-based library management system administrative dashboard mockup mapping borrowing limits, book availability, and queues.',
    problem: 'Manual logbooks for book inventory, borrows, and returns are error-prone and cause long administrative processing queues.',
    solution: 'A structured admin dashboard mockup tracking active collections, digital catalogs, borrowing lists, and fines indicators.',
    purpose: 'Streamline campus library transactions and inventory reports through a highly clean, searchable, and logical interface.',
    tech: ['Web UX Design', 'Database Mapping UI', 'System Spec Docs'],
    image: '/assets/lms.jpeg',
    canvasSize: '1440 x 900 px',
    flow: 'ISBN Scanner -> Borrow Log -> Return Due Indicator -> Overdue Alert'
  },
  {
    title: 'Hospital Appointment Booking System (HABS)',
    description: 'A patient-centric clinical appointment booking mockup designed to simplify consultant schedules and reduce clinic queues.',
    problem: 'Long waiting times, double-bookings, and complex appointment scheduling cause massive administrative overhead and patient delays.',
    solution: 'A simple dashboard mockup organizing doctor specialty tags, calendar booking grids, and patient appointment reminders.',
    purpose: 'Optimize outpatient clinics by giving patients immediate visibility into doctor availability and appointment status.',
    tech: ['Prototyping', 'User Flow Design', 'Technical Writing'],
    image: '/assets/habs.png',
    canvasSize: '1440 x 900 px',
    flow: 'Doctor Select -> Slot Selection -> Detail Input -> Appointment QR Code'
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-padding bg-zinc-50 dark:bg-zinc-900/10 canvas-dot-grid">
      <SectionReveal>
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="heading-lg font-display">System Mockup Showcase</h2>
          <p className="text-muted max-w-2xl mx-auto">
            Click on any interface artboard to review its design specifications, logical flowcharts, and system problem-solving context.
          </p>
        </div>
      </SectionReveal>

      {/* Grid of UI Mockup Previews */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <SectionReveal key={project.title} delay={index * 0.1}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-white dark:bg-zinc-900/70 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full text-left"
            >
              {/* Browser/Artboard Header Chrome */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 text-[10px] font-tech text-zinc-400 dark:text-zinc-500">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                </div>
                <span className="font-semibold">{project.title.toLowerCase().replace(/ /g, '_')}.fig</span>
                <span>{project.canvasSize}</span>
              </div>

              {/* Viewport Image */}
              <div className="aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/800x500?text=${encodeURIComponent(project.title)}+Mockup`;
                  }}
                />
                <div className="absolute inset-0 bg-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>

              {/* Body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[9px] uppercase tracking-wider font-extrabold text-primary-600 dark:text-primary-400 px-2 py-0.5 bg-primary-50 dark:bg-primary-950/50 rounded font-tech">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-zinc-950 dark:text-zinc-50 font-tech">{project.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 font-tech hover:text-primary-700 transition-colors">
                  Inspect Artboard Spec <ExternalLink size={12} />
                </div>
              </div>
            </motion.div>
          </SectionReveal>
        ))}
      </div>

      {/* Blueprint Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-zinc-950/85 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl z-10 flex flex-col"
            >
              {/* Modal Header Bar */}
              <div className="flex items-center justify-between px-6 py-4 bg-zinc-50 dark:bg-zinc-955 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2 font-tech text-xs text-zinc-500">
                  <Grid size={14} className="text-primary-500" />
                  <span>Specification Blueprint / {selectedProject.title}.fig</span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-zinc-500 dark:text-zinc-400 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="grid lg:grid-cols-12 gap-0 overflow-y-auto">
                {/* Visual Artboard Preview */}
                <div className="lg:col-span-6 bg-zinc-100 dark:bg-zinc-955 p-6 md:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 min-h-[300px]">
                  <div className="relative border border-zinc-300 dark:border-zinc-700 rounded-2xl overflow-hidden shadow-lg w-full max-w-md bg-white dark:bg-zinc-900">
                    <div className="bg-zinc-150 dark:bg-zinc-850 px-3 py-1.5 text-[8px] font-tech text-zinc-400 border-b border-zinc-250 dark:border-zinc-750 flex items-center justify-between">
                      <span>Artboard Preview</span>
                      <span>{selectedProject.canvasSize}</span>
                    </div>
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-auto object-contain"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/800x500?text=${encodeURIComponent(selectedProject.title)}+Mockup`;
                      }}
                    />
                  </div>
                </div>

                {/* Analytical Metadata */}
                <div className="lg:col-span-6 p-8 md:p-10 text-left space-y-8">
                  <div>
                    <h3 className="text-3xl font-extrabold text-zinc-950 dark:text-zinc-50 font-tech mb-2">{selectedProject.title}</h3>
                    <p className="text-zinc-650 dark:text-zinc-450 text-sm leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Logical Data Flow (System Specs) */}
                  <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-955 border border-zinc-200/60 dark:border-zinc-800/60">
                    <div className="flex items-center gap-2 mb-2 font-tech font-bold text-xs text-primary-600 dark:text-primary-400 uppercase tracking-wider">
                      <FileText size={14} /> System Logic Flow
                    </div>
                    <p className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 break-words leading-relaxed">
                      {selectedProject.flow}
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-tealblue-50 dark:bg-tealblue-950/40 border border-tealblue-200/30 flex items-center justify-center text-tealblue-500 dark:text-tealblue-400 shrink-0">
                        <Target size={20} />
                      </div>
                      <div>
                        <h4 className="font-tech font-bold text-sm text-zinc-900 dark:text-zinc-100">The Design Purpose</h4>
                        <p className="text-zinc-650 dark:text-zinc-400 text-xs mt-1 leading-relaxed">{selectedProject.purpose}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-pinky-50 dark:bg-pinky-950/40 border border-pinky-200/30 flex items-center justify-center text-pinky-500 dark:text-pinky-400 shrink-0">
                        <AlertCircle size={20} />
                      </div>
                      <div>
                        <h4 className="font-tech font-bold text-sm text-zinc-900 dark:text-zinc-100">The Practical Problem</h4>
                        <p className="text-zinc-650 dark:text-zinc-400 text-xs mt-1 leading-relaxed">{selectedProject.problem}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-accent-100/50 dark:bg-accent-950/40 border border-accent-200/30 flex items-center justify-center text-accent-600 dark:text-accent-400 shrink-0">
                        <Lightbulb size={20} />
                      </div>
                      <div>
                        <h4 className="font-tech font-bold text-sm text-zinc-900 dark:text-zinc-100">The Mockup Solution</h4>
                        <p className="text-zinc-650 dark:text-zinc-400 text-xs mt-1 leading-relaxed">{selectedProject.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Details / Tag list */}
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span key={t} className="text-[10px] font-bold font-tech text-zinc-650 dark:text-zinc-450 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full border border-zinc-200/30 dark:border-zinc-700/30">
                          {t}
                        </span>
                      ))}
                      <span className="text-[10px] font-bold font-tech text-zinc-500 bg-zinc-50 dark:bg-zinc-950 px-3 py-1 rounded-full border border-zinc-200/30 dark:border-zinc-800/30">
                        Artboard Size: {selectedProject.canvasSize}
                      </span>
                    </div>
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
