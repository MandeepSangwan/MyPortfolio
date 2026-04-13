import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "NTL CareLink",
    tech: "Next.js, Node.js, Tailwind",
    desc: "Engineered a dynamic full-stack medical tourism platform connecting international patients with specialized providers.",
    link: "https://ntl-care-link.vercel.app/",
    color: "bg-brutalist-yellow"
  },
  {
    title: "VentureNest",
    tech: "React, MongoDB, Express",
    desc: "Developed a comprehensive Administrative Dashboard for startup application management and mentor databases.",
    color: "bg-white"
  },
  {
    title: "CampusPulse",
    tech: "React, Node, Chart.js",
    desc: "Centralized feedback system with real-time data visualization for campus performance metrics.",
    color: "bg-brutalist-blue",
    text: "text-white"
  },
  {
    title: "TextUtils",
    tech: "React, JavaScript, CSS",
    desc: "High-performance string manipulation utility with real-time text analysis and dynamic formatting.",
    color: "bg-brutalist-red",
    text: "text-white"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="p-6 md:p-12 max-w-7xl mx-auto py-24">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
      >
        <h2 className="font-heading text-4xl md:text-8xl uppercase leading-none">
          Selected <br /> <span className="text-brutalist-yellow stroke-black">Works</span>
        </h2>
        <p className="font-mono text-xl font-bold max-w-xs uppercase border-l-4 border-black pl-4">
          A collection of high-performance full-stack applications.
        </p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projects.map((project, i) => (
          <motion.div 
            key={i}
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`brutalist-card p-10 flex flex-col justify-between min-h-[450px] ${project.color} ${project.text || 'text-black'} group`}
          >
            <div>
              <div className="flex justify-between items-start mb-8">
                <h3 className="font-heading text-4xl uppercase group-hover:italic transition-all">{project.title}</h3>
                <span className="font-mono font-black text-xs border-2 border-current px-2 py-1 rotate-12">FEATURED</span>
              </div>
              <p className="font-mono text-sm font-black uppercase mb-6 tracking-widest opacity-80">{project.tech}</p>
              <p className="font-mono text-xl font-bold leading-tight mb-8">{project.desc}</p>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-auto">
              {project.link ? (
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.link} 
                  target="_blank" 
                  className="brutalist-button py-3 px-6 bg-black text-white flex items-center gap-2 text-lg"
                >
                  Live Demo <ExternalLink size={20} />
                </motion.a>
              ) : (
                <div className="brutalist-button py-3 px-6 bg-black/10 text-black/40 border-black/20 flex items-center gap-2 cursor-not-allowed shadow-none text-lg">
                  Internal Preview <ExternalLink size={20} />
                </div>
              )}
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="brutalist-button py-3 px-6 bg-white text-black flex items-center gap-2 shadow-brutalist-sm text-lg"
              >
                Repo <Github size={20} />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
