"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, Award, Zap, Users, Lightbulb, TrendingUp } from "lucide-react";

const profSkills = [
  { name: "Marketing Fundamentals", level: 75, icon: TrendingUp },
  { name: "Market & Audience Analysis", level: 65, icon: Users },
  { name: "Presentation & Pitching", level: 85, icon: Award },
  { name: "Microsoft Word & Excel", level: 90, icon: CheckCircle2 },
  { name: "Content Planning", level: 70, icon: Zap },
];

const personalSkills = [
  { name: "Responsibility", icon: CheckCircle2 },
  { name: "Strategic Thinking", icon: Lightbulb },
  { name: "Fast Learner", icon: Zap },
  { name: "Teamwork", icon: Users },
  { name: "Communication Skills", icon: Award },
];

export function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const items = sectionRef.current?.querySelectorAll('.reveal-item');
    items?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-6 bg-white/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 reveal-item">
          <h2 className="text-4xl md:text-5xl font-bold">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Combining academic knowledge with practical digital tools to drive tourism innovation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Professional Skills */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold flex items-center gap-2 reveal-item">
              Professional Skills
            </h3>
            <div className="space-y-6">
              {profSkills.map((skill, idx) => (
                <div key={skill.name} className="space-y-2 reveal-item" style={{ transitionDelay: `${idx * 0.1}s` }}>
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="flex items-center gap-2">
                      <skill.icon size={16} className="text-primary" />
                      {skill.name}
                    </span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" 
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Skills */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold reveal-item">Personal Strengths</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {personalSkills.map((skill, idx) => (
                <div 
                  key={skill.name} 
                  className="reveal-item group flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-white border border-border hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all"
                  style={{ transitionDelay: `${idx * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                    <skill.icon size={24} />
                  </div>
                  <span className="font-semibold text-foreground">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Visual Background Decoration */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10" />
    </section>
  );
}
