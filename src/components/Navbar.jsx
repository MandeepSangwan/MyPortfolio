import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b-4 border-black bg-white px-6 py-4 flex items-center justify-between">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="font-heading text-2xl uppercase tracking-tighter"
      >
        MS<span className="text-brutalist-red">.</span>
      </motion.div>
      
      <div className="hidden md:flex gap-8 font-mono font-bold uppercase text-sm">
        <a href="#about" className="hover:text-brutalist-blue transition-colors underline decoration-2 underline-offset-4">About</a>
        <a href="#skills" className="hover:text-brutalist-blue transition-colors underline decoration-2 underline-offset-4">Skills</a>
        <a href="#projects" className="hover:text-brutalist-blue transition-colors underline decoration-2 underline-offset-4">Projects</a>
      </div>
      
      <a href="mailto:contact@mandeepsangwan.com" className="brutalist-button bg-brutalist-yellow text-sm py-2 px-4 shadow-brutalist-sm">
        Connect
      </a>
    </nav>
  );
}
