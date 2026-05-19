import { motion } from 'motion/react';
import { ExternalLink, Terminal, Shield, Code, Cpu } from 'lucide-react';

const projects = [
  {
    title: "Python Security Tool",
    description: "Automated vulnerability scanner and network analysis utility.",
    tags: ["Python", "Network", "Security"],
    icon: <Shield size={20} />,
    link: "#"
  },
  {
    title: "Portfolio Website",
    description: "Modern minimalistic cybersecurity themed developer portfolio.",
    tags: ["React", "Tailwind", "UI/UX"],
    icon: <Terminal size={20} />,
    link: "#"
  },
  {
    title: "Java Console Application",
    description: "Secure data management system with encrypted file storage.",
    tags: ["Java", "Security", "DB"],
    icon: <Cpu size={20} />,
    link: "#"
  },
  {
    title: "Cybersecurity Learning",
    description: "A collection of scripts and notes from CTF challenges.",
    tags: ["Scripts", "Linux", "Networking"],
    icon: <Code size={20} />,
    link: "#"
  }
];

export default function Projects() {
  return (
    <div className="pt-20 pb-24 px-6 max-w-6xl mx-auto flex-1 w-full flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-8 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-2 md:mb-4 tracking-tighter">My <span className="text-cyber-accent">Arsenal</span></h2>
          <p className="text-cyber-muted text-sm md:text-lg overflow-hidden whitespace-nowrap border-r-2 border-cyber-accent w-fit pr-2 animate-[pulse-soft_2s_infinite]">
            A record of exploits, developments, and secure deployments.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover p-5 md:p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                  <div className="p-2 md:p-3 rounded-xl bg-cyber-accent/10 text-cyber-accent group-hover:scale-110 transition-transform">
                    {project.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold group-hover:text-cyber-accent transition-colors">
                    {project.title}
                  </h3>
                </div>
                <p className="text-cyber-muted text-sm md:text-base leading-relaxed mb-4 md:mb-6 group-hover:text-cyber-text/80 transition-colors">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6 md:mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] md:text-[10px] bg-cyber-accent/5 text-cyber-accent px-2.5 py-1 rounded-full font-bold uppercase tracking-widest border border-cyber-accent/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <a href={project.link} className="btn-cyber btn-secondary !px-3 md:!px-4 !py-1.5 md:!py-2 !text-[10px] md:!text-xs">
                  Source Code <Code size={14} />
                </a>
                <a href={project.link} className="text-cyber-muted hover:text-cyber-accent transition-colors">
                  <ExternalLink size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
