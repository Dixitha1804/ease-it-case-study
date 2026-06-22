import { MockupDevice } from '@/components/case-study/MockupDevice';
import { PolishingTool } from '@/components/case-study/PolishingTool';
import { FloatingNav } from '@/components/case-study/FloatingNav';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Heart, ShieldCheck, UserCircle, Target, ArrowRight, Zap, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function EaseItCaseStudy() {
  const images = PlaceHolderImages;

  return (
    <main className="min-h-screen selection:bg-primary/10">
      <FloatingNav />
      
      {/* Hero Section */}
      <section className="section-padding flex flex-col items-center justify-center relative overflow-hidden bg-background">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="text-center mb-24 space-y-8 animate-fade-in-up">
          <span className="text-primary font-medium tracking-[0.3em] text-[10px] uppercase inline-block border-b border-primary/20 pb-2 mb-4">
            Product Design Case Study
          </span>
          <h1 className="font-headline text-7xl md:text-9xl tracking-tighter leading-[0.9] text-foreground">
            Designing <span className="italic font-normal">Ease It</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
            A wellbeing ecosystem where reflection stays personal <br className="hidden md:block" /> while support stays human.
          </p>
        </div>

        <div className="relative w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 items-center">
          <div className="space-y-8 md:text-right hidden md:block">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">Role</p>
              <p className="text-xl font-light">Lead Product Designer</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">Timeline</p>
              <p className="text-xl font-light">6 Weeks • 2024</p>
            </div>
          </div>

          <div className="animate-float">
            <MockupDevice 
              src={images[0].imageUrl} 
              alt={images[0].description} 
              hint={images[0].imageHint}
              className="max-w-[340px]"
            />
          </div>

          <div className="space-y-8 hidden md:block">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">Platform</p>
              <p className="text-xl font-light">iOS / Android</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">Focus</p>
              <p className="text-xl font-light leading-snug">Emotional Safety & Anonymity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-card border-y border-border/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-5xl md:text-8xl mb-16 italic text-foreground leading-tight">
            Witnessing, not advising.
          </h2>
          <div className="space-y-10 text-2xl md:text-3xl font-light leading-relaxed text-muted-foreground max-w-3xl">
            <p>
              In a world obsessed with fixing, sometimes the most profound healing comes from simply being seen.
            </p>
            <p>
              Existing wellness apps focus on private journaling or AI bots. Social media encourages performance and public validation.
            </p>
            <p className="text-foreground font-normal">
              Ease It was designed to occupy the sacred space in between.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Definition */}
      <section id="problem" className="section-padding bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-32">
            <span className="text-primary font-medium tracking-[0.2em] text-[10px] uppercase mb-6 block">The Context</span>
            <h2 className="font-headline text-5xl md:text-7xl">The Landscape of Isolation</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative items-start">
            <div className="text-center space-y-8 group">
              <div className="aspect-square bg-white shadow-sm rounded-full flex items-center justify-center p-8 mx-auto w-40 border border-border/10 group-hover:shadow-md transition-all duration-500">
                <p className="font-headline text-xl">Private Journaling</p>
              </div>
              <ArrowRight className="mx-auto rotate-90 md:rotate-0 text-muted-foreground/20 h-8 w-8" />
              <p className="text-muted-foreground font-light text-lg">Isolation & Echo Chambers</p>
            </div>

            <div className="text-center space-y-8 md:pt-24 scale-110">
              <div className="aspect-square bg-white shadow-xl rounded-full flex items-center justify-center p-8 mx-auto w-44 border-2 border-primary/20">
                <p className="font-headline text-2xl text-primary">Ease It</p>
              </div>
              <p className="text-primary font-bold text-xs uppercase tracking-widest">Shared Humanity</p>
            </div>

            <div className="text-center space-y-8 group">
              <div className="aspect-square bg-white shadow-sm rounded-full flex items-center justify-center p-8 mx-auto w-40 border border-border/10 group-hover:shadow-md transition-all duration-500">
                <p className="font-headline text-xl">Social Media</p>
              </div>
              <ArrowRight className="mx-auto rotate-90 md:rotate-0 text-muted-foreground/20 h-8 w-8" />
              <p className="text-muted-foreground font-light text-lg">Performance & Pressure</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Principles */}
      <section id="principles" className="section-padding bg-secondary/20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-24">
            <h2 className="font-headline text-5xl md:text-7xl mb-6">Core Principles</h2>
            <p className="text-muted-foreground text-xl font-light">The foundational non-negotiables of the experience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Human Support", desc: "True empathy over algorithmic validation.", icon: Heart },
              { title: "Anonymity", desc: "Safe expression without the weight of identity.", icon: UserCircle },
              { title: "Safety", desc: "Emotional boundaries established by default.", icon: ShieldCheck },
              { title: "Growth", desc: "Tracking progress without the pressure of metrics.", icon: Target },
            ].map((p, i) => (
              <Card key={i} className="bg-white border-none shadow-sm hover:shadow-xl transition-all duration-500 group">
                <CardContent className="p-10 space-y-6">
                  <div className="p-4 bg-secondary/50 rounded-2xl w-fit group-hover:bg-primary/10 transition-colors">
                    <p.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-headline text-2xl mb-1">{p.title}</h3>
                    <p className="text-base text-muted-foreground font-light leading-relaxed">{p.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="section-padding">
        <div className="max-w-5xl mx-auto space-y-40">
          <div className="text-center">
            <h2 className="font-headline text-5xl md:text-7xl mb-10">Authentic Voices</h2>
            <p className="text-2xl font-light text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We spoke to individuals navigating mental health journeys to understand the gap between private pain and public life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {[
              "I don't need a solution. I need to know my struggle isn't invisible.",
              "I want to share my thoughts without worrying about who sees my face.",
              "Traditional journaling feels like screaming into a void. I need a quiet echo.",
              "Social media feels like a stage. I'm looking for a sanctuary."
            ].map((quote, i) => (
              <div key={i} className="relative p-16 bg-white rounded-[3rem] shadow-sm border border-border/5 group hover:shadow-md transition-all duration-700">
                <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 opacity-[0.03] font-headline text-[15rem] text-primary leading-none select-none pointer-events-none group-hover:opacity-[0.05] transition-opacity">"</div>
                <p className="text-2xl font-light italic leading-relaxed text-foreground/80 relative z-10">{quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters of Design Decisions */}
      <div id="solution" className="bg-background">
        <section className="section-padding border-t border-border/30">
          <div className="max-w-7xl mx-auto space-y-64">
            
            {/* Chapter 1 */}
            <div className="editorial-grid items-center">
              <div className="col-span-12 md:col-span-5 space-y-10">
                <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">Chapter 01</Badge>
                <h3 className="font-headline text-5xl md:text-7xl leading-tight">Support Over Validation</h3>
                <div className="space-y-8 text-xl font-light text-muted-foreground leading-relaxed">
                  <p><strong className="text-foreground font-medium block mb-2 uppercase text-xs tracking-widest">The Problem</strong> Traditional 'Likes' trigger dopamine loops but create performance anxiety. Users fear sharing pain because they might get "low engagement."</p>
                  <p><strong className="text-foreground font-medium block mb-2 uppercase text-xs tracking-widest">The Decision</strong> Replaced likes with 'Hugs'. Hugs are non-countable for other users, removing the metric of popularity and centering the act of support.</p>
                  <p className="italic text-foreground/80">"Impact: Users shared 40% more vulnerable thoughts compared to the initial MVP."</p>
                </div>
              </div>
              <div className="col-span-12 md:col-span-7 flex justify-center items-center">
                <MockupDevice src={images[0].imageUrl} alt="Community Feed" hint="app community feed" className="max-w-[360px]" />
              </div>
            </div>

            {/* Chapter 2 */}
            <div className="editorial-grid items-center flex flex-col-reverse md:grid">
              <div className="col-span-12 md:col-span-7 flex justify-center items-center">
                <MockupDevice src={images[2].imageUrl} alt="Emotion Picker" hint="emotion selection interface" className="max-w-[360px]" />
              </div>
              <div className="col-span-12 md:col-span-5 space-y-10 md:pl-20">
                <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">Chapter 02</Badge>
                <h3 className="font-headline text-5xl md:text-7xl leading-tight">Guiding the First Word</h3>
                <div className="space-y-8 text-xl font-light text-muted-foreground leading-relaxed">
                  <p><strong className="text-foreground font-medium block mb-2 uppercase text-xs tracking-widest">The Problem</strong> When users are overwhelmed, they struggle to find words. The blank page is a barrier to relief.</p>
                  <p><strong className="text-foreground font-medium block mb-2 uppercase text-xs tracking-widest">The Decision</strong> A color-based emotion picker that primes the user. By selecting a feeling first, the app provides the vocabulary to begin.</p>
                  <p className="italic text-foreground/80">"Result: Reduced time-to-first-sentence by 25 seconds in usability testing."</p>
                </div>
              </div>
            </div>

            {/* Chapter 3 */}
            <div className="editorial-grid items-center">
              <div className="col-span-12 md:col-span-5 space-y-10">
                <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">Chapter 03</Badge>
                <h3 className="font-headline text-5xl md:text-7xl leading-tight">The Dynamic Aura</h3>
                <div className="space-y-8 text-xl font-light text-muted-foreground leading-relaxed">
                  <p><strong className="text-foreground font-medium block mb-2 uppercase text-xs tracking-widest">The Problem</strong> Profile photos create bias. People want to be known for their journey, not their physical appearance.</p>
                  <p><strong className="text-foreground font-medium block mb-2 uppercase text-xs tracking-widest">The Decision</strong> The Aura Generator. Every user is represented by a shifting gradient based on their emotional history—abstract, beautiful, and deeply personal.</p>
                  <p className="italic text-foreground/80">"Feedback: Users reported feeling 'truly safe' to be honest for the first time."</p>
                </div>
              </div>
              <div className="col-span-12 md:col-span-7 flex justify-center items-center">
                <MockupDevice src={images[1].imageUrl} alt="Aura Generator" hint="abstract profile avatar" className="max-w-[360px]" />
              </div>
            </div>

          </div>
        </section>
      </div>

      {/* Paradigm Comparison */}
      <section className="section-padding bg-card">
        <div className="max-w-5xl mx-auto">
          <div className="mb-24 text-center">
            <h2 className="font-headline text-5xl md:text-7xl mb-6">Shifting the Paradigm</h2>
            <p className="text-muted-foreground font-light text-xl">Reimagining social interactions for emotional safety.</p>
          </div>
          
          <div className="overflow-hidden rounded-[3rem] shadow-xl border border-border/20 bg-white">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead className="py-8 px-10 text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground">Conventional Apps</TableHead>
                  <TableHead className="py-8 px-10 text-[10px] uppercase tracking-[0.2em] font-bold text-primary">Ease It Experience</TableHead>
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
                    <TableCell className="py-8 px-10 font-light text-lg text-muted-foreground">{trad}</TableCell>
                    <TableCell className="py-8 px-10 font-medium text-lg text-foreground">{ease}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Design System Details */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="editorial-grid gap-16">
            <div className="col-span-12 md:col-span-4 space-y-10">
              <span className="text-primary font-bold tracking-[0.2em] text-[10px] uppercase block">Visual Craft</span>
              <h2 className="font-headline text-5xl md:text-6xl">The Visual Language</h2>
              <p className="text-muted-foreground font-light text-xl leading-relaxed">
                Calm by design. Every pixel was chosen to lower the heart rate and foster a sense of serenity.
              </p>
              
              <div className="flex gap-6">
                {[
                  { color: "bg-background", label: "Warm Cream" },
                  { color: "bg-primary", label: "Trust Blue" },
                  { color: "bg-accent", label: "Sky Blue" },
                  { color: "bg-foreground", label: "Text Ink" },
                ].map((c, i) => (
                  <div key={i} className="group cursor-help relative">
                    <div className={cn("w-14 h-14 rounded-full border border-border shadow-inner transition-transform group-hover:scale-110", c.color)} />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-12 md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-10">
              {[
                { label: "Typography", val: "Playfair / Inter" },
                { label: "Grid", val: "8px System" },
                { label: "Radius", val: "24px / 48px" },
                { label: "Stroke", val: "2pt Balanced" },
                { label: "Animation", val: "Bezier Ease" },
                { label: "Shadows", val: "Soft Ambient" },
              ].map((item, i) => (
                <div key={i} className="p-10 border border-border/10 rounded-[2.5rem] bg-white shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-3">{item.label}</p>
                  <p className="font-headline text-2xl">{item.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experimental Tooling */}
      <div id="tool">
        <PolishingTool />
      </div>

      {/* Reflection & Closing */}
      <section className="section-padding bg-foreground text-background">
        <div className="max-w-4xl mx-auto space-y-20">
          <h2 className="font-headline text-6xl md:text-9xl italic font-light opacity-90">Reflection.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-8">
              <h3 className="font-headline text-3xl text-primary-foreground/90">Function Over Convention</h3>
              <p className="font-light text-xl leading-relaxed opacity-70">
                Designing for emotional wellbeing required questioning common social conventions. Small interaction decisions, such as removing public metrics, had a larger emotional impact than adding complex features.
              </p>
            </div>
            <div className="space-y-8">
              <h3 className="font-headline text-3xl text-primary-foreground/90">Safety as a Foundation</h3>
              <p className="font-light text-xl leading-relaxed opacity-70">
                Emotional safety isn't a feature; it's the core architecture. Building a product where users can be vulnerable means designing friction back into the experience—asking "Are you ready?" is a gesture of profound care.
              </p>
            </div>
          </div>
          
          <div className="pt-32 border-t border-background/10 text-center">
            <p className="text-muted-foreground uppercase tracking-[0.4em] text-[10px] mb-10 opacity-50 font-bold">Case Study Crafted by</p>
            <h4 className="font-headline text-4xl md:text-6xl mb-4">Your Name</h4>
            <p className="opacity-40 font-light text-lg">Senior Product Designer • 2024</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-border/30 bg-background text-center">
        <div className="flex justify-center gap-16 text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Portfolio</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-primary transition-colors">Email</a>
        </div>
      </footer>
    </main>
  );
}
