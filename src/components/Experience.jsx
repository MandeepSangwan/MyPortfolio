import { motion } from 'framer-motion';

export default function Experience() {
  const roles = [
    {
      title: "Core Technical Team Member",
      org: "TBI CGC University",
      period: "Dec 2025 - Present",
      color: "bg-white",
      desc: "Providing technical support for digital infrastructure, site maintenance, and feature implementation."
    },
    {
      title: "Google Campus Brand Ambassador",
      org: "CGC University",
      period: "Nov 2025 - Present",
      color: "bg-brutalist-yellow",
      desc: "Leading campus-wide engagement initiatives for Google Gemini AI Trials."
    },
    {
      title: "Marketing & Content",
      org: "E-Cell CGC",
      period: "2024-2025",
      color: "bg-brutalist-blue",
      text: "text-white",
      desc: "Organized Shark Tank-style events and managed entrepreneurial marketing projects."
    }
  ];

  return (
    <section className="p-6 md:p-12 max-w-7xl mx-auto py-24">
      <motion.h2 
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="font-heading text-4xl md:text-7xl uppercase mb-16 text-center"
      >
        Proven <span className="bg-black text-white px-4">Track Record</span>
      </motion.h2>
      
      <div className="space-y-12">
        {roles.map((role, i) => (
          <motion.div 
            key={i}
            initial={{ x: i % 2 === 0 ? -100 : 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: "spring", damping: 15 }}
            className={`brutalist-card p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 ${role.color} ${role.text || ''} relative`}
          >
            <div className="relative z-10 flex-1">
              <p className="font-mono text-sm uppercase font-black opacity-60 mb-2 tracking-[0.2em]">{role.period}</p>
              <h3 className="font-heading text-3xl md:text-4xl uppercase mb-2">{role.title}</h3>
              <p className="font-mono font-black text-xl mb-6 inline-block bg-current/10 px-2">{role.org}</p>
              <p className="font-mono text-lg font-bold max-w-3xl leading-snug">{role.desc}</p>
            </div>
            <div className="font-heading text-9xl absolute right-10 bottom-0 opacity-10 select-none hidden lg:block">
              {i + 1}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
