import { motion } from 'framer-motion';

export const ArrowScribble = ({ className }) => (
  <svg viewBox="0 0 100 50" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <motion.path
      d="M10 25C30 10 70 40 90 25M90 25L80 15M90 25L80 35"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    />
  </svg>
);

export const HighlightScribble = ({ className }) => (
  <svg viewBox="0 0 200 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <motion.path
      d="M10 30C40 10 160 50 190 30"
      stroke="#FACC15"
      strokeWidth="12"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      style={{ opacity: 0.6 }}
    />
  </svg>
);

export const Sticker = ({ text, className, color = "bg-brutalist-red" }) => (
  <motion.div
    whileHover={{ rotate: 5, scale: 1.1 }}
    className={`inline-block px-4 py-1 font-heading text-sm uppercase text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${color} ${className}`}
  >
    {text}
  </motion.div>
);
