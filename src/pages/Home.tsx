import { motion } from 'motion/react';
import { 
  ArrowRight, Mail, Instagram, MessageCircle, 
  Shield, Code, Cpu, Terminal, 
  Award, Download, ExternalLink, 
  User, CheckCircle2, Globe, MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const TypingText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setDisplayedText(text.substring(0, index));
      index++;
      if (index > text.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, [text]);

  return <span className="glow-text">{displayedText}</span>;
};

const SkillCard = ({ title, icon: Icon, level }: { title: string, icon: any, level: number }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card glass-card-hover p-6 group"
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 rounded-lg bg-cyber-accent/10 text-cyber-accent group-hover:scale-110 transition-transform duration-300">
        <Icon size={24} />
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-cyber-accent/40 to-cyber-accent shadow-[0_0_10px_rgba(0,229,255,0.5)]"
      />
    </div>
    <div className="mt-2 text-right text-[10px] text-cyber-muted font-mono tracking-widest uppercase">
      Level: {level}%
    </div>
  </motion.div>
);

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const toggleVisible = () => window.scrollY > 500 ? setVisible(true) : setVisible(false);
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-10 right-10 p-4 glass-card bg-cyber-accent text-cyber-bg z-50 hover:scale-110 active:scale-95 transition-transform"
    >
      <ArrowRight className="-rotate-90" size={24} />
    </motion.button>
  );
};

export default function Home() {
  return (
    <div className="flex-1 w-full overflow-x-hidden pt-12">
      <ScrollToTop />
      
      {/* BACKGROUND EFFECTS */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-cyber-accent/10 to-transparent blur-[120px] opacity-20" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyber-accent/5 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:space-y-32 space-y-20 md:mb-32 mb-16">
        
        {/* HERO SECTION */}
        <section className="md:min-h-[80vh] min-h-[70vh] flex flex-col md:flex-row items-center gap-8 md:gap-12 pt-10 md:pt-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-accent/10 border border-cyber-accent/20 text-cyber-accent text-[10px] font-bold tracking-[2px] uppercase mb-4 md:mb-6">
              <span className="w-2 h-2 rounded-full bg-cyber-accent animate-pulse" />
              Live & Secure
            </div>
            <h1 className="text-5xl md:text-[90px] font-bold leading-none tracking-[-3px] mb-4">
              <TypingText text="SAURABH67" />
            </h1>
            <h2 className="text-xl md:text-3xl text-cyber-muted font-medium mb-6 md:mb-8">
              Building <span className="text-cyber-accent">Secure Digital Systems</span>
            </h2>
            <p className="hidden md:block text-cyber-muted/80 text-lg max-w-xl mb-10 leading-relaxed">
              Cybersecurity Analyst & Full-Stack Developer specializing in building secure, resilient, and high-performance digital systems.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
              <Link to="/projects" className="btn-cyber btn-primary group scale-90 md:scale-100">
                View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative w-[240px] h-[240px] md:w-[450px] md:h-[450px]"
          >
            {/* Animated Glow Rings */}
            <div className="absolute inset-0 rounded-full border-2 border-cyber-accent/20 scale-110 animate-pulse" />
            <div className="absolute inset-0 rounded-full border-[1px] border-cyber-accent/10 scale-125 animate-pulse hidden md:block" style={{ animationDelay: '1s' }} />
            
            <div className="floating w-full h-full relative z-10 flex items-center justify-center">
              <div className="neon-ring w-48 h-48 md:w-80 md:h-80 scale-110">
                <div className="w-full h-full rounded-full bg-[#050816] flex items-center justify-center overflow-hidden border border-cyber-accent/30 shadow-[0_0_30px_rgba(0,229,255,0.15)] md:shadow-[0_0_50px_rgba(0,229,255,0.2)]">
                   <img 
                     src="https://img.sanishtech.com/u/3f43111942c8a4ff28790fbd88b90a6b.webp" 
                     alt="SAURABH67" 
                     className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                     referrerPolicy="no-referrer"
                   />
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ABOUT ME SECTION - Redesigned for Premium Mobile-First Feel */}
        <section id="about" className="relative md:pt-16 pt-0">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden">
            <div className="w-full h-full bg-[linear-gradient(to_right,#00e5ff11_1px,transparent_1px),linear-gradient(to_bottom,#00e5ff11_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 relative z-10"
          >
            {/* Left Content Column */}
            <div className="md:col-span-12 lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-cyber-accent text-[10px] font-bold tracking-[3px] uppercase">
                  <Terminal size={14} className="animate-pulse" />
                  <span>About Profile</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
                  ABOUT <span className="text-cyber-accent glow-text">ME</span>
                </h2>
                <div className="text-cyber-accent/80 font-mono text-[10px] md:text-sm tracking-widest uppercase">
                  <TypingText text="Cybersecurity Learner & Full-Stack Developer" />
                </div>
                <div className="relative h-px w-full max-w-md bg-white/5 overflow-hidden">
                  <motion.div 
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-cyber-accent/50 to-transparent"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-cyber-muted text-xs font-mono">
                  <MapPin size={14} className="text-cyber-accent" />
                  <span>Maharashtra, India</span>
                </div>
                <p className="text-cyber-muted text-sm md:text-base leading-relaxed">
                  I am a <span className="text-white font-semibold">Cybersecurity Learner & Full-Stack Developer</span> based in Maharashtra, India. 
                  I bridge the gap between innovation and security, building modern digital systems that are as resilient as they are high-performing.
                </p>
                <p className="text-cyber-muted text-sm md:text-base leading-relaxed">
                  I work with <span className="text-cyber-accent/80 font-mono">Python, Java, C++, and Frontend Development</span>. My approach focuses on creating futuristic web experiences powered by AI and secure digital technologies.
                </p>
              </div>

              {/* Skills Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {["Cybersecurity", "Python", "Java", "C++", "Frontend"].map((skill) => (
                  <span key={skill} className="px-3 py-1 rounded-md bg-cyber-accent/5 border border-cyber-accent/10 text-cyber-accent text-[10px] md:text-[11px] font-bold uppercase tracking-widest hover:border-cyber-accent/30 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>

              <p className="text-[10px] md:text-xs text-cyber-muted italic opacity-60">
                “Building Secure Digital Experiences”
              </p>
            </div>

            {/* Right Quote/Dream Card Column */}
            <div className="md:col-span-12 lg:col-span-5 flex flex-col justify-center">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-accent/5 blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-cyber-accent/10 transition-all" />
                <div className="relative z-10 space-y-4">
                  <Shield size={32} className="text-cyber-accent opacity-50 group-hover:scale-110 transition-transform" />
                  <p className="text-cyber-text text-sm md:text-base italic font-medium leading-relaxed">
                    "My dream is to join <span className="text-cyber-accent font-bold">Maharashtra Cyber</span> and help build a safer digital future for everyone."
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-10 h-px bg-cyber-accent/30" />
                    <span className="text-[10px] md:text-xs font-mono uppercase tracking-[2px] text-cyber-muted">
                      Vision Protocol
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* CONTACT QUICK LINKS SECTION */}
        <section className="pt-4 flex justify-center">
          <div className="flex gap-3 bg-white/[0.02] border border-white/5 p-2 rounded-2xl backdrop-blur-md">
            <a 
              href="https://wa.me/917499642462" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 glass-card hover:bg-cyber-accent hover:text-cyber-bg transition-all duration-300 group"
              title="WhatsApp"
            >
              <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
            </a>

            <a 
              href="https://www.instagram.com/saurabhh_404" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 glass-card hover:bg-cyber-accent hover:text-cyber-bg transition-all duration-300 group"
              title="Instagram"
            >
              <Instagram size={18} className="group-hover:scale-110 transition-transform" />
            </a>

            <a 
              href="mailto:sauravgolande@gmail.com" 
              className="p-3 glass-card hover:bg-cyber-accent hover:text-cyber-bg transition-all duration-300 group"
              title="Email"
            >
              <Mail size={18} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </section>

        {/* FOOTER SECTION */}
        <section className="md:pt-32 pt-12 pb-12 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-xl font-bold tracking-tighter">SAURABH<span className="text-cyber-accent">67</span></h3>
            </div>
            <div className="text-[9px] md:text-[10px] uppercase font-mono tracking-[4px] text-cyber-muted opacity-60">
              © 2026 Saurabh67 • Secure Portfolio
            </div>
          </div>
        </section>
      </div>
      
    </div>
  );
}
