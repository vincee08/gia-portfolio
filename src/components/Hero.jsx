import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Layout, FileText, BarChart3 } from 'lucide-react';

const profileImg = '/assets/gia.png';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden canvas-dot-grid">
      {/* Background blobs / designer grids */}
      <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(139,92,246,0.04)_0%,transparent_100%)]"></div>
      
      {/* Accent Grid Guides (simulate vector grids) */}
      <div className="absolute top-1/4 left-10 w-40 h-[1px] bg-primary-500/20 hidden lg:block" />
      <div className="absolute top-1/4 left-10 w-[1px] h-40 bg-primary-500/20 hidden lg:block" />
      <div className="absolute bottom-1/4 right-10 w-40 h-[1px] bg-primary-500/20 hidden lg:block" />
      <div className="absolute bottom-1/4 right-10 w-[1px] h-40 bg-primary-500/20 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10 w-full">
        {/* Bio Text Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold tracking-wider text-primary-600 dark:text-primary-400 uppercase bg-primary-50 dark:bg-primary-950/40 border border-primary-200/50 dark:border-primary-900/30 rounded-lg font-tech">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-ping"></span>
            BSIT System Designer
          </div>
          
          <h1 className="heading-xl tracking-tight leading-[1.1] mb-2 text-darkteal-950 dark:text-zinc-50">
            Princess Gia <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-primary-500 via-pinky-500 to-tealblue-500 bg-clip-text text-transparent font-display">
              Celocia
            </span>
          </h1>

          <div className="text-xl md:text-3xl font-tech font-medium text-zinc-700 dark:text-zinc-300 h-10 flex items-center">
            <span className="text-zinc-400 mr-2">&lt;</span>
            <Typewriter
              words={['UI/UX Mockup Designer', 'System Documentarian', 'Data Analyst', '4th Year BSIT Student']}
              loop={0}
              cursor
              cursorStyle='_/'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1800}
            />
            <span className="text-zinc-400 ml-1">&gt;</span>
          </div>

          <p className="text-lg text-muted max-w-xl">
            A passionate 4th-year BSIT student specializing in building high-fidelity system mockups, structuring comprehensive technical documentation, and translating raw system datasets into actionable insights.
          </p>

          {/* Quick Specialties Pills */}
          <div className="flex flex-wrap gap-3 pt-2">
            <span className="flex items-center gap-1.5 px-3 py-1 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-700 dark:text-zinc-300">
              <Layout size={14} className="text-violet-500" /> UI/UX Mockups
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-700 dark:text-zinc-300">
              <FileText size={14} className="text-amber-500" /> Technical Documentation
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-700 dark:text-zinc-300">
              <BarChart3 size={14} className="text-emerald-500" /> Data Analysis
            </span>
          </div>

          <div className="flex flex-wrap gap-4 pt-6">
            <a href="#projects" className="btn-primary">
              View My Mockups <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-secondary">
              Let's Collaborate
            </a>
          </div>
        </motion.div>

        {/* Profile Image & Figma Artboard Mockup Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          {/* Mockup Canvas Area */}
          <div className="relative p-6 bg-zinc-100 dark:bg-zinc-900/50 rounded-[32px] border border-zinc-200 dark:border-zinc-800 shadow-xl max-w-sm md:max-w-md w-full">
            
            {/* Top Editor Banner */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800 text-[10px] font-tech text-zinc-400 dark:text-zinc-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
              </div>
              <span className="font-semibold tracking-wider uppercase">Artboard: Profile_Gia</span>
              <span>100%</span>
            </div>

            {/* Figma-style Canvas */}
            <div className="relative mt-6 aspect-[4/5] bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden group shadow-inner">
              
              {/* Canvas Rulers/Guides */}
              <div className="absolute top-0 inset-x-0 h-4 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-[8px] font-tech text-zinc-400 flex items-center px-2 select-none pointer-events-none">
                0px ... 100px ... 200px ... 300px ... 400px
              </div>
              <div className="absolute left-0 inset-y-0 w-4 bg-zinc-50 dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 text-[8px] font-tech text-zinc-400 flex flex-col justify-start items-center pt-6 select-none pointer-events-none space-y-8">
                <span>0</span>
                <span>100</span>
                <span>200</span>
                <span>300</span>
              </div>

              {/* Vector Selection Handles */}
              <div className="absolute inset-0 border border-primary-500 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-20">
                {/* 4 corner handles */}
                <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-primary-500" />
                <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-primary-500" />
                <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-primary-500" />
                <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-primary-500" />
                
                {/* Frame tag */}
                <div className="absolute top-4 left-4 bg-primary-500 text-white font-tech text-[9px] px-1.5 py-0.5 rounded shadow">
                  Image: gia.png (w: 380px, h: 475px)
                </div>
              </div>

              {/* Profile Image itself */}
              <img
                src={profileImg}
                alt="Princess Gia Celocia"
                className="w-full h-full object-cover pt-4 pl-4"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x500?text=Princess+Gia+Celocia';
                }}
              />

              {/* Coordinates Indicator overlay */}
              <div className="absolute bottom-2 right-2 bg-zinc-900/80 backdrop-blur text-white font-tech text-[9px] px-2 py-1 rounded border border-zinc-700/50">
                X: 120 | Y: 240
              </div>
            </div>
            
            {/* Design System Metadata */}
            <div className="mt-4 flex items-center justify-between text-[11px] font-tech text-zinc-500">
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> Opacity: 100%</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Radius: 16px</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Border: None</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
