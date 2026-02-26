"use client";

import { Compass, Instagram } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="py-12 px-6 border-t border-zinc-800 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-primary rounded-lg text-white">
            <Compass size={20} />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-white">Voyagefolio</span>
        </div>
        
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-zinc-400 text-sm">
            &copy; {year} Samandar Sayfiyev. All rights reserved.
          </p>
          <p className="text-xs text-zinc-500">
            creased by{" "}
            <a 
              href="https://www.instagram.com/life_of_mukhammed" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-primary font-semibold hover:text-secondary transition-colors inline-flex items-center gap-1"
            >
              Mukhammadzokhid <Instagram size={12} />
            </a>
          </p>
        </div>
        
        <div className="flex gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
