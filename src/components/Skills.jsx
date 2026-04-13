import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: "Stack",
    skills: ["Java", "JavaScript", "C++", "Python", "SQL"],
    color: "bg-brutalist-yellow"
  },
  {
    title: "Client",
    skills: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion"],
    color: "bg-white"
  },
  {
    title: "Server",
    skills: ["Node.js", "Express.js", "RESTful APIs", "Java Core"],
    color: "bg-brutalist-blue",
    text: "text-white"
  },
  {
    title: "Ops",
    skills: ["Git", "GitHub", "Vercel", "Docker", "Postman", "MongoDB"],
    color: "bg-brutalist-red",
    text: "text-white"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="p-6 md:p-12 max-w-7xl mx-auto py-24">
      <motion.h2 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="font-heading text-4xl md:text-7xl uppercase mb-16"
      >
        Arsenal <span className="text-brutalist-red tracking-widest">[SKILLS]</span>
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skillGroups.map((group, i) => (
          <motion.div 
            key={i}
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
            className={`brutalist-card p-8 ${group.color} ${group.text || 'text-black'} group cursor-default`}
          >
            <h3 className="font-heading text-2xl uppercase mb-6 border-b-4 border-current pb-2 group-hover:translate-x-2 transition-transform">
              {group.title}
            </h3>
            <ul className="font-mono space-y-2 text-lg font-black">
              {group.skills.map((skill, si) => (
                <motion.li 
                  key={skill}
                  whileHover={{ x: 10, color: i === 0 || i === 1 ? "#3333FF" : "#FACC15" }}
                  className="flex items-center gap-2"
                >
                  <span className="text-xs">⬤</span> {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
