"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight } from "lucide-react";

export function Hero() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Tourism Student | Future Marketing Specialist";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50)
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(34,102,80,0.1),transparent)]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://picsum.photos/seed/bg/1920/1080')] opacity-[0.03] mix-blend-multiply pointer-events-none" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-8">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm tracking-widest uppercase animate-fade-in-up">
          Samarqand • Uzbekistan
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold font-headline animate-fade-in-up">
          Samandar <span className="text-primary italic">Sayfiyev</span>
        </h1>
        
        <p className="text-xl md:text-2xl font-medium text-muted-foreground min-h-[1.5em] animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {typedText}<span className="animate-pulse">|</span>
        </p>
        
        <p className="max-w-2xl mx-auto text-lg text-balance leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          "Turizm va marketing yo‘nalishida rivojlanib, xalqaro darajada professional bo‘lishni maqsad qilganman."
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground px-8 py-6 text-lg hover:shadow-xl hover:shadow-primary/20 transition-all hover:-translate-y-1">
            <a href="#about" className="flex items-center gap-2">
              About Me <ArrowRight size={20} />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8 py-6 text-lg hover:bg-background/50 backdrop-blur-sm transition-all hover:shadow-lg hover:-translate-y-1">
            <a href="#contact">Contact</a>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
        <a href="#about">
          <ChevronDown size={32} className="text-primary" />
        </a>
      </div>

      {/* Floating Shapes */}
      <div className="absolute top-20 right-[15%] w-8 h-8 rounded-full border-2 border-primary/20 animate-float" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-40 left-[10%] w-12 h-12 rotate-45 border-2 border-secondary/20 animate-float" style={{ animationDuration: '5s' }} />
    </section>
  );
}
