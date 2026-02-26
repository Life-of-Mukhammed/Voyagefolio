"use client";

import { Target, Globe, Briefcase } from "lucide-react";

const goals = [
  {
    title: "Practical Experience",
    text: "Gain hands-on marketing experience in international agencies.",
    icon: Briefcase,
  },
  {
    title: "Branding Specialist",
    text: "Become a renowned specialist in tourism destination branding.",
    icon: Target,
  },
  {
    title: "International Reach",
    text: "Work internationally to bring global standards to local tourism.",
    icon: Globe,
  },
];

export function Goals() {
  return (
    <section className="py-24 px-6 bg-white relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Future Goals</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>
          <p className="text-xl text-muted-foreground leading-relaxed">
            I am driven by the vision of a modernized tourism sector in Uzbekistan, powered by strategic marketing and sustainable growth.
          </p>
          
          <div className="space-y-6">
            {goals.map((goal) => (
              <div key={goal.title} className="flex gap-6 items-start group">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <goal.icon size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold">{goal.title}</h3>
                  <p className="text-muted-foreground">{goal.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-primary/20 z-10" />
          <img 
            src="https://picsum.photos/seed/travel/1000/1000" 
            alt="Travel inspiration" 
            className="w-full h-full object-cover"
            data-ai-hint="aerial destination"
          />
          <div className="absolute bottom-8 left-8 z-20 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl max-w-xs">
            <p className="font-headline font-bold text-primary italic">
              "Destinations are not places, but a new way of seeing things."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
