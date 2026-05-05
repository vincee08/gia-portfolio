import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';

const profileImg = '/assets/profile.JPG';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(14,165,233,0.08)_0%,transparent_100%)]"></div>
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-primary-600 uppercase bg-primary-50 dark:bg-primary-900/30 rounded-full">
            Available for new opportunities
          </div>
          <h1 className="heading-xl mb-4">
            Hi, I'm <span className="text-primary-600">Vince Buladaco</span>
          </h1>
          <div className="text-2xl md:text-3xl font-medium text-slate-700 dark:text-slate-300 mb-6 h-12">
            <Typewriter
              words={['Full-Stack Web Developer', 'Automation Specialist', 'IoT Developer', 'AI Solutions Architect']}
              loop={0}
              cursor
              cursorStyle='|'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </div>
          <p className="text-lg text-muted mb-8 max-w-lg">
            Empowering businesses through <strong>Automation</strong>, <strong>Innovation</strong>, and <strong>AI</strong>.
            I build scalable web applications and smart IoT systems that solve real-world problems.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a href="#projects" className="btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
            <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">
              <ArrowRight size={18} className="rotate-90" /> Download Resume
            </button>
          </div>

          <div className="flex gap-6 items-center">
            <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors"><Github size={24} /></a>
            <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors"><Linkedin size={24} /></a>
            <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors"><Mail size={24} /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-primary-500 rounded-2xl rotate-6 opacity-20 animate-pulse"></div>
            <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 rounded-2xl -rotate-3 transition-transform hover:rotate-0 duration-500 overflow-hidden shadow-2xl">
              <img
                src={profileImg}
                alt="Profile"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400?text=Profile+Image';
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
