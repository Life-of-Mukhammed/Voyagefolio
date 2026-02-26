"use client";

import { Mail, MapPin, Send, Instagram, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/samandar.syf?igsh=MW9lcXk5YWxlZG41" },
  { icon: Github, href: "https://github.com/Life-of-Mukhammed/Voyagefolio.git" },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Get In Touch</h2>
            <p className="text-xl text-muted-foreground">
              Have a project or collaboration in mind? I'd love to hear from you.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-lg">
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary border border-border">
                <MapPin size={24} />
              </div>
              <span className="font-medium">Samarqand, Uzbekistan</span>
            </div>
            <div className="flex items-center gap-4 text-lg">
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary border border-border">
                <Mail size={24} />
              </div>
              <span className="font-medium">samandar.sayfiyev@email.com</span>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold">Follow My Journey</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-2xl bg-white border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:shadow-lg transition-all"
                >
                  <social.icon size={28} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />
          
          <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1">Name</label>
              <Input placeholder="John Doe" className="h-14 rounded-2xl bg-muted/30 border-none focus-visible:ring-primary" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1">Email</label>
              <Input type="email" placeholder="john@example.com" className="h-14 rounded-2xl bg-muted/30 border-none focus-visible:ring-primary" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1">Message</label>
              <Textarea placeholder="Tell me about your project..." className="min-h-[150px] rounded-2xl bg-muted/30 border-none focus-visible:ring-primary py-4" />
            </div>
            <Button className="w-full h-14 rounded-2xl bg-primary text-white text-lg font-bold shadow-xl hover:shadow-primary/20 hover:-translate-y-1 transition-all">
              Send Message <Send size={20} className="ml-2" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
