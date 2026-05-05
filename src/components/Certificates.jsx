import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import SectionReveal from './SectionReveal';

const cert1 = '/assets/certificate-1.jpg';
const cert2 = '/assets/certificate-2.jpg';
const cert3 = '/assets/certificate-3.jpg';
const cert4 = '/assets/certificate-4.jpg';
const cert5 = '/assets/certificate-5.jpg';
const cert6 = '/assets/certificate-6.png';

const certificates = [
  { id: 1, title: 'The Power of Color in Graphic Design', issuer: 'Davao del Norte State College', image: cert1 },
  { id: 2, title: 'Journey from Science Practitioner to Information Technology Specialist', issuer: 'Davao del Norte State College', image: cert2 },
  { id: 3, title: 'ICARI 2025', issuer: 'Patin-ay, Prosperidad, Agusan del Sur', image: cert3 },
  { id: 4, title: 'ICARI 2025', issuer: 'Patin-ay, Prosperidad, Agusan del Sur', image: cert4 },
  { id: 5, title: 'Hackathon 4th runner-up', issuer: 'Davao del Norte State College', image: cert5 },
  { id: 6, title: 'Introduction to Packet Tracer', issuer: 'Cisco Networking Academy', image: cert6 },
];

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="heading-lg">Certifications</h2>
            <p className="text-muted max-w-2xl mx-auto">
              Recognized achievements and professional training in software engineering and emerging technologies.
            </p>
          </div>
        </SectionReveal>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <SectionReveal key={cert.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer glass-card rounded-2xl overflow-hidden p-4 h-full shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                        e.target.src = `https://via.placeholder.com/800x600?text=${encodeURIComponent(cert.title)}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ZoomIn className="text-white" size={32} />
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative max-w-5xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl z-10"
            >
              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors z-20"
              >
                <X size={24} />
              </button>
              
              <div className="flex flex-col">
                <div className="w-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-4 md:p-8">
                  <img 
                    src={selectedCert.image} 
                    alt={selectedCert.title} 
                    className="max-w-full h-auto max-h-[70vh] shadow-xl rounded-lg"
                    onError={(e) => {
                        e.target.src = `https://via.placeholder.com/1200x800?text=${encodeURIComponent(selectedCert.title)}`;
                    }}
                  />
                </div>
                <div className="p-8 bg-white dark:bg-slate-900">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{selectedCert.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 font-medium">{selectedCert.issuer}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
