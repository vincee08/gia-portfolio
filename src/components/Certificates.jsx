import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, ZoomIn, Award } from 'lucide-react';
import SectionReveal from './SectionReveal';

const cert1 = '/assets/Journey from Science Practitioner to Information Technolog Specialist.png';
const cert2 = '/assets/The Power of Color in Graphic Design - Theory, Psychology, and Practice.png';
const cert3 = '/assets/Individual Certicate ICARI 2025.jpg';
const cert4 = '/assets/ICARI - 2025.jpg';
const cert5 = '/assets/CISCO - Introduction to Packet Tracer.jpeg';

const certificates = [
  { 
    id: 1, 
    title: 'Journey from Science Practitioner to Information Technology Specialist', 
    issuer: 'Davao del Norte State College', 
    image: cert1 
  },
  { 
    id: 2, 
    title: 'The Power of Color in Graphic Design - Theory, Psychology, and Practice', 
    issuer: 'Davao del Norte State College', 
    image: cert2 
  },
  { 
    id: 3, 
    title: 'Individual Certificate ICARI 2025', 
    issuer: 'Patin-ay, Prosperidad, Agusan del Sur (ICARI)', 
    image: cert3 
  },
  { 
    id: 4, 
    title: 'ICARI 2025 Participation', 
    issuer: 'Patin-ay, Prosperidad, Agusan del Sur (ICARI)', 
    image: cert4 
  },
  { 
    id: 5, 
    title: 'CISCO - Introduction to Packet Tracker', 
    issuer: 'Cisco Networking Academy', 
    image: cert5 
  },
];

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="section-padding bg-white dark:bg-zinc-950/20 canvas-dot-grid">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="inline-flex p-3 rounded-2xl bg-primary-100 dark:bg-primary-950/30 text-primary-600 mb-4 border border-primary-250/20">
              <Award size={24} />
            </div>
            <h2 className="heading-lg font-display">Certifications & Achievements</h2>
            <p className="text-muted max-w-2xl mx-auto">
              Professional training courses, participation certificates, and specialization records in information technology and graphic design psychology.
            </p>
          </div>
        </SectionReveal>

        {/* Certificate Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <SectionReveal key={cert.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 h-full shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850/50">
                    <img 
                      src={cert.image} 
                      alt={cert.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                          e.target.src = `https://via.placeholder.com/800x600?text=Certificate`;
                      }}
                    />
                    <div className="absolute inset-0 bg-zinc-950/65 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="flex flex-col items-center gap-1">
                        <ZoomIn className="text-white" size={24} />
                        <span className="text-[10px] font-tech text-white uppercase tracking-wider">Inspect Credentials</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="font-bold font-tech text-base text-zinc-900 dark:text-white mt-4 line-clamp-2 leading-snug group-hover:text-primary-600 transition-colors">
                    {cert.title}
                  </h3>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-medium font-tech border-t border-zinc-100 dark:border-zinc-800 pt-3">
                  {cert.issuer}
                </p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-zinc-950/90 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative max-w-4xl w-full bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl z-10"
            >
              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 text-white rounded-xl hover:bg-black/80 transition-colors z-20"
              >
                <X size={20} />
              </button>
              
              <div className="flex flex-col">
                <div className="w-full bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center p-6 md:p-10 border-b border-zinc-200 dark:border-zinc-850">
                  <img 
                    src={selectedCert.image} 
                    alt={selectedCert.title} 
                    className="max-w-full h-auto max-h-[65vh] shadow-lg rounded-xl border border-zinc-200 dark:border-zinc-800"
                    onError={(e) => {
                        e.target.src = `https://via.placeholder.com/1200x800?text=Certificate`;
                    }}
                  />
                </div>
                <div className="p-8 text-left bg-white dark:bg-zinc-900">
                  <h3 className="text-xl md:text-2xl font-bold font-tech text-zinc-900 dark:text-white mb-2">{selectedCert.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-405 text-sm font-medium font-tech">{selectedCert.issuer}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
