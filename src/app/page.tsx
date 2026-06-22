
'use client';

import { MockupDevice } from '@/components/case-study/MockupDevice';
import { PolishingTool } from '@/components/case-study/PolishingTool';
import { FloatingNav } from '@/components/case-study/FloatingNav';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowRight } from 'lucide-react';

export default function EaseItCaseStudy() {
  const images = PlaceHolderImages;

  return (
    <main className="min-h-screen bg-background selection:bg-primary/10 relative overflow-x-hidden">
      {/* Background Cloud Gradients - Positioned as per reference */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Top Right behind Phone */}
        <div className="absolute top-[5%] right-[-5%] w-[50vw] h-[50vw] bg-[#4E88CB]/10 blur-[140px] rounded-full animate-drift-slow" />
        
        {/* Bottom Left */}
        <div className="absolute bottom-[5%] left-[-10%] w-[45vw] h-[45vw] bg-[#4E88CB]/8 blur-[120px] rounded-full animate-drift" />
        
        {/* Middle Leftish Warmth */}
        <div className="absolute top-[35%] left-[10%] w-[35vw] h-[35vw] bg-accent/30 blur-[130px] rounded-full animate-drift-slow opacity-60" />
      </div>

      <FloatingNav />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-24 px-6 md:px-[8vw] min-h-[95vh] flex flex-col justify-center z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-16">
            <div className="space-y-10">
              <div className="space-y-4">
                <Badge variant="outline" className="text-muted-foreground/60 border-foreground/10 bg-transparent rounded-full px-4 py-1 text-[10px] uppercase tracking-widest font-body font-bold">
                  Product Design Case Study
                </Badge>
                <h1 className="font-headline text-8xl md:text-[10rem] font-medium leading-[0.8] tracking-tighter text-foreground lowercase">
                  ease it
                </h1>
              </div>
              
              <div className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-semibold tracking-tight text-foreground/90 max-w-[600px] leading-[1.1]">
                  Share. Connect. <span className="text-brand-blue">Breath.</span>
                </h2>
                <p className="max-w-[480px] text-xl md:text-2xl text-muted-foreground font-body font-light leading-relaxed">
                  A safe space for your thoughts, feelings, and moments.
                </p>
              </div>
            </div>

            {/* Role Summary Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16 border-t border-foreground/5 font-body">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4 opacity-60">Role</p>
                <p className="text-xl font-medium">Product Designer</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4 opacity-60">Timeline</p>
                <p className="text-xl font-medium">6 weeks</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4 opacity-60">Platform</p>
                <p className="text-xl font-medium">iOS & Android</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4 opacity-60">Focus</p>
                <p className="text-xl font-medium leading-tight">Wellbeing</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group w-full max-w-[320px]">
              <MockupDevice 
                src={images[0].imageUrl} 
                alt={images[0].description} 
                hint={images[0].imageHint}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="why" className="section-padding bg-transparent relative z-10 border-y border-border/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-5xl md:text-7xl font-bold mb-16 text-foreground leading-tight tracking-tight">
            Witnessing, not advising.
          </h2>
          <div className="space-y-10 text-xl md:text-2xl font-light leading-relaxed text-muted-foreground max-w-3xl font-body">
            <p>
              In a world obsessed with fixing, sometimes the most profound healing comes from simply being seen.
            </p>
            <p>
              Existing wellness apps focus on private journaling or AI bots. Social media encourages performance and public validation.
            </p>
            <p className="text-foreground font-normal">
              <span className="font-headline font-medium lowercase">ease it</span> was designed to occupy the sacred space in between.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Definition */}
      <section className="section-padding bg-transparent relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-32">
            <span className="text-primary font-medium tracking-[0.2em] text-[10px] uppercase mb-6 block font-body">The Context</span>
            <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">The Landscape of Isolation</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative items-start">
            <div className="text-center space-y-8 group font-body">
              <div className="aspect-square bg-white shadow-sm rounded-full flex items-center justify-center p-8 mx-auto w-40 border border-border/10 group-hover:shadow-md transition-all duration-500">
                <p className="font-headline font-semibold text-xl">Private Journaling</p>
              </div>
              <ArrowRight className="mx-auto rotate-90 md:rotate-0 text-muted-foreground/20 h-8 w-8" />
              <p className="text-muted-foreground font-light text-lg">Isolation & Echo Chambers</p>
            </div>

            <div className="text-center space-y-8 md:pt-24 scale-110">
              <div className="aspect-square bg-white shadow-xl rounded-full flex items-center justify-center p-8 mx-auto w-44 border-2 border-primary/20">
                <p className="font-headline font-semibold text-2xl text-primary lowercase">ease it</p>
              </div>
              <p className="text-primary font-bold text-xs uppercase tracking-widest font-body">Shared Humanity</p>
            </div>

            <div className="text-center space-y-8 group font-body">
              <div className="aspect-square bg-white shadow-sm rounded-full flex items-center justify-center p-8 mx-auto w-40 border border-border/10 group-hover:shadow-md transition-all duration-500">
                <p className="font-headline font-semibold text-xl">Social Media</p>
              </div>
              <ArrowRight className="mx-auto rotate-90 md:rotate-0 text-muted-foreground/20 h-8 w-8" />
              <p className="text-muted-foreground font-light text-lg">Performance & Pressure</p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapters of Design Decisions */}
      <div id="chapters" className="bg-transparent relative z-10">
        <section className="section-padding border-t border-border/10">
          <div className="max-w-7xl mx-auto space-y-64">
            
            {/* Chapter 1 */}
            <div className="editorial-grid items-center">
              <div className="col-span-12 md:col-span-5 space-y-10">
                <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold font-body">Chapter 01</Badge>
                <h3 className="font-headline text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">Support Over Validation</h3>
                <div className="space-y-8 text-lg md:text-xl font-light text-muted-foreground leading-relaxed font-body">
                  <p><strong className="text-foreground font-semibold block mb-2 uppercase text-[10px] tracking-widest font-body">The Problem</strong> Traditional 'Likes' trigger dopamine loops but create performance anxiety. Users fear sharing pain because they might get "low engagement."</p>
                  <p><strong className="text-foreground font-semibold block mb-2 uppercase text-[10px] tracking-widest font-body">The Decision</strong> Replaced likes with 'Hugs'. Hugs are non-countable for other users, removing the metric of popularity and centering the act of support.</p>
                  <p className="italic text-foreground/80 font-body">"Impact: Users shared 40% more vulnerable thoughts compared to the initial MVP."</p>
                </div>
              </div>
              <div className="col-span-12 md:col-span-7 flex justify-center items-center">
                <MockupDevice src={images[0].imageUrl} alt="Community Feed" hint="app community feed" className="max-w-[320px]" />
              </div>
            </div>

            {/* Chapter 2 */}
            <div className="editorial-grid items-center flex flex-col-reverse md:grid">
              <div className="col-span-12 md:col-span-7 flex justify-center items-center">
                <MockupDevice src={images[2].imageUrl} alt="Emotion Picker" hint="emotion selection interface" className="max-w-[320px]" />
              </div>
              <div className="col-span-12 md:col-span-5 space-y-10 md:pl-20">
                <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold font-body">Chapter 02</Badge>
                <h3 className="font-headline text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">Guiding the First Word</h3>
                <div className="space-y-8 text-lg md:text-xl font-light text-muted-foreground leading-relaxed font-body">
                  <p><strong className="text-foreground font-semibold block mb-2 uppercase text-[10px] tracking-widest font-body">The Problem</strong> When users are overwhelmed, they struggle to find words. The blank page is a barrier to relief.</p>
                  <p><strong className="text-foreground font-semibold block mb-2 uppercase text-[10px] tracking-widest font-body">The Decision</strong> A color-based emotion picker that primes the user. By selecting a feeling first, the app provides the vocabulary to begin.</p>
                  <p className="italic text-foreground/80 font-body">"Result: Reduced time-to-first-sentence by 25 seconds in usability testing."</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Paradigm Comparison */}
      <section id="final" className="section-padding bg-transparent relative z-10 backdrop-blur-[1px]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-24 text-center">
            <h2 className="font-headline text-5xl md:text-7xl font-bold mb-6 tracking-tight">Shifting the Paradigm</h2>
            <p className="text-muted-foreground font-light text-xl font-body">Reimagining social interactions for emotional safety.</p>
          </div>
          
          <div className="overflow-hidden rounded-[3rem] shadow-xl border border-border/20 bg-white/80 backdrop-blur-md">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead className="py-8 px-10 text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground font-headline">Conventional Apps</TableHead>
                  <TableHead className="py-8 px-10 text-[10px] uppercase tracking-[0.2em] font-bold text-primary font-headline">ease it Experience</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ["Likes & Metrics", "Hugs (Private & Non-Countable)"],
                  ["Public Followers", "Shared Journeys & Connections"],
                  ["Static Profile Photos", "Evolving Emotional Auras"],
                  ["Social Validation", "Empathetic Witnessing"],
                  ["Engagement Loops", "Reflection Intervals"],
                  ["Performative Feeds", "Sensitive Content Safeguards"],
                ].map(([trad, ease], i) => (
                  <TableRow key={i} className="hover:bg-secondary/10 transition-colors">
                    <TableCell className="py-8 px-10 font-light text-lg text-muted-foreground font-body">{trad}</TableCell>
                    <TableCell className="py-8 px-10 font-medium text-lg text-foreground font-body">{ease}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Experimental Tooling */}
      <div className="relative z-10">
        <PolishingTool />
      </div>

      {/* Reflection & Closing */}
      <section id="learnings" className="section-padding bg-foreground text-background relative z-10">
        <div className="max-w-4xl mx-auto space-y-20">
          <h2 className="font-headline text-6xl md:text-9xl font-bold opacity-90 tracking-tighter">Reflection.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-8 font-body">
              <h3 className="font-headline text-3xl font-semibold text-primary-foreground/90">Function Over Convention</h3>
              <p className="font-light text-xl leading-relaxed opacity-70">
                Designing for emotional wellbeing required questioning common social conventions. Small interaction decisions, such as removing public metrics, had a larger emotional impact than adding complex features.
              </p>
            </div>
            <div className="space-y-8 font-body">
              <h3 className="font-headline text-3xl font-semibold text-primary-foreground/90">Safety as a Foundation</h3>
              <p className="font-light text-xl leading-relaxed opacity-70">
                Emotional safety isn't a feature; it's the core architecture. Building a product where users can be vulnerable means designing friction back into the experience—asking "Are you ready?" is a gesture of profound care.
              </p>
            </div>
          </div>
          
          <div className="pt-32 border-t border-background/10 text-center font-body">
            <p className="text-muted-foreground uppercase tracking-[0.4em] text-[10px] mb-10 opacity-50 font-bold">Case Study Crafted by</p>
            <h4 className="font-headline text-4xl md:text-6xl font-bold mb-4">Your Name</h4>
            <p className="opacity-40 font-light text-lg">Senior Product Designer • 2024</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-border/10 bg-background text-center font-body relative z-10">
        <div className="flex justify-center gap-16 text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Portfolio</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-primary transition-colors">Email</a>
        </div>
      </footer>
    </main>
  );
}
