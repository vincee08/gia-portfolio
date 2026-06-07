import { useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Journey from './components/Journey'
import Experience from './components/Experience'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import CursorFollower from './components/CursorFollower'
import Footer from './components/Footer'
import SectionReveal from './components/SectionReveal'

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <CursorFollower />
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary-600 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Global Background Decoration */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#fffdf4] dark:bg-darkteal-750">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(157,160,215,0.06),transparent_50%)]" />
        
        {/* Interactive Spotlight */}
        <motion.div 
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="absolute w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-[150px] z-0"
        />

        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-24 -left-24 w-1/2 h-1/2 bg-pinky-500/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -bottom-24 -right-24 w-1/2 h-1/2 bg-tealblue-500/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 bg-accent-500/5 rounded-full blur-[100px]" 
        />
      </div>

      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Journey />
        <TechStack />
        <Projects />
        <Certificates />
        <Experience />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App
