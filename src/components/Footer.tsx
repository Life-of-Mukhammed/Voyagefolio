"use client";

import { Compass } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="py-12 px-6 border-t border-border bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-primary rounded-lg text-white">
            <Compass size={20} />
          </div>
          <span className="font-headline font-bold text-lg">Voyagefolio</span>
        </div>
        
        <p className="text-muted-foreground text-sm">
          &copy; {year} Samandar Sayfiyev. All rights reserved. Designed for international excellence.
        </p>
        
        <div className="flex gap-8 text-sm font-medium">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
