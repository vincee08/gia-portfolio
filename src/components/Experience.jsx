import { Layout, FileText, BarChart3, Database } from 'lucide-react';
import SectionReveal from './SectionReveal';

const services = [
  {
    title: 'System Mockup Design',
    description: 'Developing high-fidelity interactive wireframes, user interfaces, and mobile/web system prototypes in Figma that capture exact user flows and system operations.',
    icon: <Layout className="text-primary-500" size={32} />,
  },
  {
    title: 'Technical Documentation',
    description: 'Drafting comprehensive Software Requirement Specifications (SRS), flowcharts, database schema diagrams, user manuals, and project logs for developers.',
    icon: <FileText className="text-accent-500" size={32} />,
  },
  {
    title: 'Data Analysis',
    description: 'Interpreting datasets, compiling status sheets, and designing analytics dashboard wireframes to translate complex logs into clean charts.',
    icon: <BarChart3 className="text-tealblue-500" size={32} />,
  },
  {
    title: 'Information Technology',
    description: 'Applying core BSIT methodologies to balance system database constraints with clean frontend layout logic and responsive interfaces.',
    icon: <Database className="text-pinky-500" size={32} />,
  },
];

export default function Experience() {
  return (
    <section id="services" className="section-padding bg-zinc-950 text-zinc-100 relative overflow-hidden canvas-dot-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/50 to-zinc-950 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="heading-lg text-white font-display">Services & Specialties</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Delivering professional systems mockup design, data analysis reports, and software documentation to bridge the gap between clients and developer teams.
            </p>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <SectionReveal key={service.title} delay={index * 0.1}>
              <div className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300 h-full flex flex-col justify-between text-left">
                <div>
                  <div className="mb-6 inline-flex p-3 rounded-2xl bg-zinc-950 border border-zinc-850">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-4 font-tech text-white">{service.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
