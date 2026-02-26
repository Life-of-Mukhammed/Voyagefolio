"use client";

import { useState } from "react";
import { aiMarketingInsightGenerator } from "@/ai/flows/ai-marketing-insight-generator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Loader2, Quote } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AIInsights() {
  const [keywords, setKeywords] = useState("");
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keywords.trim()) return;

    setLoading(true);
    try {
      const result = await aiMarketingInsightGenerator({ keywords });
      setInsight(result.insight);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation failed",
        description: "Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-insights" className="py-24 px-6 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-white blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] rounded-full bg-secondary blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-semibold mb-2">
            <Sparkles size={16} className="text-secondary" />
            AI Marketing Strategist
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-headline">Generate Insights</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Input keywords related to tourism or a destination, and let my AI tool generate a strategic marketing tagline for you.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl space-y-8">
          <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4">
            <Input 
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. Sustainable Tourism, Samarqand, Cultural Heritage"
              className="flex-1 bg-muted border-none h-14 rounded-2xl text-foreground text-lg focus-visible:ring-secondary"
            />
            <Button 
              type="submit" 
              disabled={loading || !keywords}
              className="h-14 px-8 rounded-2xl bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all shadow-xl disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Generate Insight"}
            </Button>
          </form>

          {insight && (
            <div className="animate-fade-in-up p-8 rounded-2xl bg-muted/50 border-2 border-dashed border-primary/20 text-center space-y-4 relative">
              <Quote size={40} className="absolute top-4 left-4 text-primary/10" />
              <p className="text-2xl font-headline font-bold text-primary italic leading-tight">
                "{insight}"
              </p>
              <div className="h-1 w-12 bg-secondary rounded-full mx-auto" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
