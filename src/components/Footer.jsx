export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 py-12 px-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <a href="#" className="flex items-center gap-2 text-xl font-bold font-outfit text-primary-600">
            <img src="/logo.png" alt="Vince Logo" className="w-6 h-6 object-contain" />
            <span>Vince<span className="text-slate-900 dark:text-white">Portfolio</span></span>
          </a>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Innovating through code and automation.
          </p>
        </div>

        <div className="flex gap-8">
          <a href="#about" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">About</a>
          <a href="#projects" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">Projects</a>
          <a href="#certificates" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">Certificates</a>
          <a href="#contact" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">Contact</a>
        </div>

        <div className="text-sm text-slate-500 dark:text-slate-400">
          &copy; {currentYear} Vince Buladaco. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
