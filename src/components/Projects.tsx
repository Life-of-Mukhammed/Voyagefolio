"use client";

import { useEffect, useRef } from "react";
import { FolderRoot, Globe, Leaf, BarChart3 } from "lucide-react";

const projects = [
  {
    title: "Tourism Marketing Presentations",
    desc: "Academic research and visual presentations on modern tourism trends.",
    icon: Globe,
    color: "bg-blue-500"
  },
  {
    title: "Ecotourism Concept",
    desc: "A strategic development plan for sustainable tourism in Samarqand region.",
    icon: Leaf,
    color: "bg-green-500"
  },
  {
    title: "Digital Marketing Research",
    desc: "Analysis of social media impact on destination choice among Gen Z.",
    icon: BarChart3,
    color: "bg-purple-500"
  },
  {
    title: "Consumer Behavior Analysis",
    desc: "Comprehensive study on tourist decision-making patterns in Uzbekistan.",
    icon: FolderRoot,
    color: "bg-orange-500"
  },
];

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const cards = containerRef.current?.querySelectorAll('.reveal-card');
    cards?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-16" ref={containerRef}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 reveal-card">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Academic Projects</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>
          <p className="text-lg text-muted-foreground max-w-lg">
            Showcasing strategic thinking and creative problem-solving in tourism and marketing.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, idx) => (
            <div 
              key={project.title} 
              className="reveal-card group relative p-8 rounded-3xl bg-white border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 overflow-hidden"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <project.icon size={80} />
              </div>
              
              <div className="relative z-10 space-y-4">
                <div className={`w-12 h-12 rounded-2xl ${project.color} flex items-center justify-center text-white shadow-lg`}>
                  <project.icon size={24} />
                </div>
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.desc}
                </p>
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-primary/0 via-primary/5 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
