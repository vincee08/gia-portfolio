export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 py-12 px-6 border-t border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-left md:text-center w-full">
        <div>
          <a href="#" className="flex items-center gap-2 text-xl font-extrabold font-display text-primary-600">
            <span>Gia<span className="text-zinc-900 dark:text-white font-tech font-light text-base">.design</span></span>
          </a>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-tech font-medium">
            Visualizing systems, analyzing data, documenting success.
          </p>
        </div>

        <div className="flex gap-8 font-tech text-sm">
          <a href="#about" className="text-zinc-650 dark:text-zinc-400 hover:text-primary-500 transition-colors">About</a>
          <a href="#projects" className="text-zinc-650 dark:text-zinc-400 hover:text-primary-500 transition-colors">Projects</a>
          <a href="#certificates" className="text-zinc-650 dark:text-zinc-400 hover:text-primary-500 transition-colors">Certificates</a>
          <a href="#contact" className="text-zinc-650 dark:text-zinc-400 hover:text-primary-500 transition-colors">Contact</a>
        </div>

        <div className="text-xs font-tech text-zinc-500 dark:text-zinc-400">
          &copy; {currentYear} Princess Gia Celocia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
