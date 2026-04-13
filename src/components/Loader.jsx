import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const words = ["DESIGN", "CODE", "CREATE", "WITH MANDEEP"];

export default function Loader({ onComplete }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index === words.length - 1) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 1200); // Give the last word more screen time
      return () => clearTimeout(timeout);
    }
    const timeout = setTimeout(() => {
      setIndex(prev => prev + 1);
    }, 1000); // Slower pacing for readability
    return () => clearTimeout(timeout);
  }, [index, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-brutalist-yellow"
    >
      <div className="relative overflow-hidden h-24 md:h-48 w-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          {index < words.length && (
            <motion.h1
              key={words[index]}
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="font-heading text-6xl md:text-9xl text-black uppercase"
            >
              {words[index]}
            </motion.h1>
          )}
        </AnimatePresence>
      </div>
      
      {/* Brutalist Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '40px 40px' }} 
      />
    </motion.div>
  );
}
