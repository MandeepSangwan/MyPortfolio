import { motion } from 'framer-motion';
import { ArrowScribble, HighlightScribble, Sticker } from './Scribbles';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center p-6 md:p-12 bg-white overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl w-full z-10">
        
        <div className="order-2 lg:order-1 relative">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex gap-2 mb-6 flex-wrap">
              <Sticker text="MERN STACK" color="bg-brutalist-blue" className="-rotate-2" />
              <Sticker text="JAVA EXPERT" color="bg-brutalist-red" className="rotate-3" />
              <Sticker text="2026 READY" color="bg-brutalist-green" className="-rotate-1 text-black" />
            </div>

            <div className="relative inline-block w-full">
              <h1 className="font-heading text-6xl md:text-8xl lg:text-[7.5rem] leading-[0.85] uppercase mb-4 relative z-10 transition-all tracking-tighter">
                Mandeep <br /> 
                <span className="text-brutalist-blue relative">
                  Sangwan
                  <HighlightScribble className="absolute -bottom-4 left-0 w-full h-auto -z-10 text-brutalist-yellow" />
                </span>
              </h1>
            </div>
            
            <p className="font-mono text-xl md:text-3xl font-bold border-l-8 border-brutalist-yellow pl-4 mb-12 mt-8 max-w-xl">
              Software Engineer crafting <span className="bg-brutalist-yellow px-2">high-performance</span> digital experiences.
            </p>

            <div className="flex gap-4 items-center relative">
              <a href="#projects" className="brutalist-button bg-black text-white hover:bg-brutalist-blue text-2xl px-10 py-5">
                Explore Work
              </a>
              <ArrowScribble className="absolute left-full ml-4 w-32 h-auto text-brutalist-red hidden xl:block" />
            </div>
          </motion.div>
        </div>

        <div className="order-1 lg:order-2 relative flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative w-full max-w-lg"
          >
            <div className="absolute -inset-4 border-4 border-black bg-brutalist-yellow -z-10 translate-x-6 translate-y-6" />
            <div className="border-4 border-black overflow-hidden bg-white">
              <img 
                src="/DSC_1348_straight.jpg" 
                alt="Mandeep Sangwan" 
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
              />
            </div>
          </motion.div>
        </div>

      </div>


      {/* Hero Marquee */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden whitespace-nowrap opacity-10 select-none pointer-events-none border-y-4 border-black py-2 bg-brutalist-yellow">
        <div className="animate-marquee font-heading text-4xl uppercase flex gap-12">
          <span>CREATIVE DEVELOPER • AI INNOVATOR • PROBLEM SOLVER • FULL STACK ARCHITECT • </span>
          <span>CREATIVE DEVELOPER • AI INNOVATOR • PROBLEM SOLVER • FULL STACK ARCHITECT • </span>
        </div>
      </div>
    </section>
  );
}
