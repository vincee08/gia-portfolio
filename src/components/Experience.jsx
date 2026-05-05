import { Layout, Database, Cpu, BrainCircuit } from 'lucide-react';
import SectionReveal from './SectionReveal';

const services = [
  {
    title: 'Web Development',
    description: 'Building responsive, high-performance websites and web applications using modern frameworks like React and robust backends like PHP/MySQL.',
    icon: <Layout className="text-blue-500" size={32} />,
  },
  {
    title: 'API Integration',
    description: 'Connecting systems and automating workflows through seamless third-party API integrations and custom API development.',
    icon: <Database className="text-green-500" size={32} />,
  },
  {
    title: 'IoT Development',
    description: 'Creating smart systems that connect hardware sensors to digital dashboards for real-time monitoring and control.',
    icon: <Cpu className="text-purple-500" size={32} />,
  },
  {
    title: 'AI & Automation',
    description: 'Implementing AI-driven solutions and automation scripts to optimize business processes and increase efficiency.',
    icon: <BrainCircuit className="text-pink-500" size={32} />,
  },
];

export default function Experience() {
  return (
    <section id="services" className="section-padding bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="heading-lg text-white">Services & Expertise</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Providing specialized technical services to help businesses innovate and scale in the digital age.
            </p>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <SectionReveal key={service.title} delay={index * 0.1}>
              <div className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700 hover:border-primary-500/50 transition-all duration-300 h-full">
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
