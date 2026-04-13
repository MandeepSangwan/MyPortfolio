import { Linkedin, Github, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white p-12 mt-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-heading text-6xl md:text-8xl uppercase mb-8 leading-none">
            Let's <br /> <span className="text-brutalist-yellow">Connect</span>
          </h2>
          <p className="font-mono text-xl max-w-md opacity-80">
            Open for collaborations, interesting projects, or just a chat about AI and Web Dev.
          </p>
        </div>
        
        <div className="flex flex-col gap-6 justify-center">
          <a href="https://linkedin.com/in/mandeepsangwan" target="_blank" className="flex items-center gap-4 text-2xl font-heading uppercase hover:text-brutalist-yellow transition-colors group">
            <div className="p-3 bg-white text-black group-hover:bg-brutalist-yellow transition-colors">
              <Linkedin />
            </div>
            LinkedIn
          </a>
          <a href="https://github.com/Mandeep Sangwan" target="_blank" className="flex items-center gap-4 text-2xl font-heading uppercase hover:text-brutalist-yellow transition-colors group">
            <div className="p-3 bg-white text-black group-hover:bg-brutalist-yellow transition-colors">
              <Github />
            </div>
            GitHub
          </a>
          <a href="mailto:contact@mandeepsangwan.com" className="flex items-center gap-4 text-2xl font-heading uppercase hover:text-brutalist-yellow transition-colors group">
            <div className="p-3 bg-white text-black group-hover:bg-brutalist-yellow transition-colors">
              <Mail />
            </div>
            Email Me
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-sm uppercase opacity-50">
        <p>© 2026 Mandeep Sangwan</p>
        <div className="flex items-center gap-2">
          <MapPin size={14} /> Bhiwani, Haryana, India
        </div>
        <p>Built with React + Vite + Brutalism</p>
      </div>
    </footer>
  );
}
