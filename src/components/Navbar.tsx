import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Navbar() {
  const location = useLocation();
  const path = location.pathname;

  const logoUrl = "https://img.sanishtech.com/u/036e40473c0f62224e2ab59edd5c44df.png";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 h-[70px] flex items-center justify-between px-6 md:px-12 bg-cyber-bg/80 border-b border-white/5 backdrop-blur-xl">
      <Link to="/" className="flex items-center gap-3 font-bold tracking-[2px] text-cyber-accent group">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          className="w-10 h-10 rounded-lg overflow-hidden border border-cyber-accent/30 shadow-[0_0_15px_rgba(0,229,255,0.2)]"
        >
          <img 
            src={logoUrl} 
            alt="Logo" 
            className="w-full h-auto object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <span className="text-xl font-display">SAURABH<span className="opacity-60 font-light">67</span></span>
      </Link>
      
      <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-widest uppercase">
        <Link
          to="/"
          className={`relative transition-all duration-300 hover:text-cyber-accent ${
            path === '/' ? 'text-cyber-accent' : 'text-cyber-muted'
          }`}
        >
          Home
          {path === '/' && (
            <motion.div layoutId="navbar-indicator" className="absolute -bottom-1 left-0 w-full h-[2px] bg-cyber-accent shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
          )}
        </Link>
        <Link
          to="/projects"
          className={`relative transition-all duration-300 hover:text-cyber-accent ${
            path === '/projects' ? 'text-cyber-accent' : 'text-cyber-muted'
          }`}
        >
          Projects
          {path === '/projects' && (
            <motion.div layoutId="navbar-indicator" className="absolute -bottom-1 left-0 w-full h-[2px] bg-cyber-accent shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
          )}
        </Link>
        <a
          href="mailto:sauravgolande@gmail.com"
          className="transition-all duration-300 text-cyber-muted hover:text-cyber-accent hover:glow-text"
        >
          Contact
        </a>
      </div>


    </nav>
  );
}
