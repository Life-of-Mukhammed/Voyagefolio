"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="relative group reveal">
          <div className="absolute -inset-4 bg-primary/10 rounded-2xl blur-xl group-hover:bg-primary/20 transition-all duration-500" />
          <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-white/50 shadow-2xl">
            <Image 
              src="https://picsum.photos/seed/samandar/800/800" 
              alt="Samandar Sayfiyev" 
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              data-ai-hint="portrait professional"
            />
          </div>
        </div>

        <div className="space-y-8 reveal" style={{ transitionDelay: '0.2s' }}>
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>

          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p className="text-foreground font-medium">
              Men Ipak Yo'li va Madaniy Meros Xalqaro Universiteti turizm yo‘nalishi talabasi-man.
            </p>
            <p>
              Turizmni iqtisodiy rivojlanish, hudud brendingi va xalqaro imij bilan bog‘liq strategik soha sifatida ko‘raman. 
              Mening maqsadim — O'zbekistonning boy madaniy merosini zamonaviy marketing strategiyalari orqali dunyoga tanitish.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {[
              "Tourism Marketing",
              "Digital Marketing",
              "Brand Development",
              "Content Strategy"
            ].map((interest) => (
              <div key={interest} className="flex items-center gap-3 p-4 rounded-xl bg-white shadow-sm border border-border group hover:border-primary transition-all">
                <div className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform" />
                <span className="font-semibold text-foreground">{interest}</span>
              </div>
            ))}
          </div>

          <p className="italic text-primary/80 font-medium">
            Currently improving my English and professional skills to meet international standards.
          </p>
        </div>
      </div>
    </section>
  );
}
