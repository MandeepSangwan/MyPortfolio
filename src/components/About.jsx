import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12
    }
  }
};

export default function About() {
  return (
    <section id="about" className="p-6 md:p-12 max-w-7xl mx-auto py-24">
      <motion.h2 
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="font-heading text-4xl md:text-7xl uppercase mb-16 border-b-8 border-black pb-4"
      >
        About <span className="text-brutalist-blue italic">Me</span>
      </motion.h2>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {/* Main Hook */}
        <motion.div variants={itemVariants} className="md:col-span-2 brutalist-card p-10 bg-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brutalist-yellow -mr-16 -mt-16 rotate-45 transition-transform group-hover:scale-110" />
          <h3 className="font-heading text-3xl uppercase mb-6 text-brutalist-red relative z-10">The Core</h3>
          <p className="font-mono text-xl leading-relaxed relative z-10 font-bold">
            I am an ambitious B.Tech Computer Science student at CGC University Mohali. 
            I bridge the gap between technical infrastructure and human communication.
            Hold a 7.5 CGPA and currently tracking a 60-day DSA persistence challenge.
          </p>
        </motion.div>

        {/* Location & Status */}
        <motion.div variants={itemVariants} className="brutalist-card p-10 bg-brutalist-yellow flex flex-col justify-between">
          <div>
            <h3 className="font-heading text-3xl uppercase mb-6">HQ</h3>
            <p className="font-mono font-bold text-2xl uppercase leading-none">Bhiwani, Haryana, <br/>India</p>
          </div>
          <div className="mt-8 pt-8 border-t-4 border-black">
            <p className="font-mono text-xs uppercase font-black text-black/40 mb-2">Availability</p>
            <p className="font-mono font-bold text-lg bg-black text-white p-2 text-center uppercase">Ready for Internships</p>
          </div>
        </motion.div>

        {/* AI Interest */}
        <motion.div variants={itemVariants} className="brutalist-card p-10 bg-black text-white relative group">
          <div className="absolute inset-0 bg-brutalist-green opacity-0 group-hover:opacity-20 transition-opacity" />
          <h3 className="font-heading text-3xl uppercase mb-6 text-brutalist-green">AI Pulse</h3>
          <ul className="font-mono space-y-3 text-lg font-bold">
            <li className="flex items-center gap-2"><span className="text-brutalist-green">▶</span> LLMs & NLP</li>
            <li className="flex items-center gap-2"><span className="text-brutalist-green">▶</span> Agentic Workflows</li>
            <li className="flex items-center gap-2"><span className="text-brutalist-green">▶</span> Computer Vision</li>
            <li className="flex items-center gap-2"><span className="text-brutalist-green">▶</span> Zero-Shot Learning</li>
          </ul>
        </motion.div>

        {/* Problem Solver */}
        <motion.div variants={itemVariants} className="md:col-span-2 brutalist-card p-10 bg-brutalist-blue text-white">
          <h3 className="font-heading text-3xl uppercase mb-6">Execution Strategy</h3>
          <p className="font-mono text-xl font-bold italic">
            "I don't just write code; I architect solutions that scale. My approach is data-driven, user-centric, and brutally efficient."
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
