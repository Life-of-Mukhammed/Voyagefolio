"use client";

import { GraduationCap, MapPin } from "lucide-react";

export function Education() {
  return (
    <section className="py-24 px-6 bg-primary/5">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold">Education</h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto" />
        </div>

        <div className="relative border-l-2 border-primary/20 ml-4 md:ml-0 md:pl-0 pl-8 space-y-12">
          <div className="relative group">
            <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-primary border-4 border-background group-hover:scale-125 transition-transform" />
            
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-widest">
                2021 — Present
              </span>
              <h3 className="text-2xl font-bold">Tourism (Bachelor’s Degree)</h3>
              <div className="flex items-center gap-2 text-primary font-medium">
                <GraduationCap size={18} />
                Ipak Yo'li va Madaniy Meros Xalqaro Universiteti
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin size={14} />
                Samarqand, Uzbekistan
              </div>
              <p className="pt-4 text-muted-foreground max-w-2xl leading-relaxed">
                Focusing on international tourism standards, cultural heritage management, and destination marketing strategies within the Silk Road context.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
