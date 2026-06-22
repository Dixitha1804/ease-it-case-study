"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { generatePolishedCaseStudyCopy } from '@/ai/flows/generate-polished-case-study-copy';
import { Sparkles, Loader2, RotateCcw } from 'lucide-react';

export function PolishingTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePolish = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    try {
      const result = await generatePolishedCaseStudyCopy({ rawNotes: input });
      setOutput(result.polishedCopy);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="section-padding bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <span className="text-primary font-medium tracking-widest text-xs uppercase mb-4 block">Process Tooling</span>
          <h2 className="font-headline text-4xl md:text-5xl mb-6">Polishing the Narrative</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light leading-relaxed">
            As a designer, I built internal tools to help refine raw insights into editorial storytelling. Try the polishing engine below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <label className="text-sm font-medium text-foreground/70 ml-1">Raw Design Notes</label>
            <Textarea
              placeholder="e.g., I replaced likes with hugs because I want users to feel supported instead of judged. Traditional metrics make people anxious."
              className="min-h-[200px] bg-background/50 border-foreground/10 focus:ring-primary/20"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button 
              onClick={handlePolish} 
              disabled={isLoading || !input}
              className="w-full bg-primary hover:bg-primary/90 text-white py-6"
            >
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Refine Insight
            </Button>
          </div>

          <div className="space-y-4 h-full">
            <label className="text-sm font-medium text-foreground/70 ml-1">Editorial Copy</label>
            <Card className="min-h-[200px] bg-white border-none shadow-sm flex flex-col">
              <CardContent className="p-6 flex-1 italic text-foreground/80 leading-relaxed font-light">
                {output || "Polished output will appear here..."}
              </CardContent>
              {output && (
                <div className="p-4 border-t border-muted/20 bg-muted/5 flex justify-end">
                  <Button variant="ghost" size="sm" onClick={() => setOutput('')}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
