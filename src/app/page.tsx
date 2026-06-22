import { MockupDevice } from '@/components/case-study/MockupDevice';
import { PolishingTool } from '@/components/case-study/PolishingTool';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Heart, ShieldCheck, UserCircle, Target, ArrowRight, Zap, Info } from 'lucide-react';

export default function EaseItCaseStudy() {
  const images = PlaceHolderImages;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding flex flex-col items-center justify-center relative overflow-hidden bg-background">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="text-center mb-16 space-y-6 animate-fade-in-up">
          <span className="text-primary font-medium tracking-[0.2em] text-xs uppercase inline-block border-b border-primary/20 pb-1">
            Product Design Case Study
          </span>
          <h1 className="font-headline text-7xl md:text-9xl tracking-tight leading-none text-foreground">
            Designing <span className="italic">Ease It</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
            Creating a wellbeing ecosystem where reflection stays personal while support stays human.
          </p>
        </div>

        <div className="relative w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="space-y-4 md:text-right hidden md:block">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Role</p>
              <p className="text-lg font-light">Product Designer</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Timeline</p>
              <p className="text-lg font-light">6 Weeks</p>
            </div>
          </div>

          <div className="animate-float">
            <MockupDevice 
              src={images[0].imageUrl} 
              alt={images[0].description} 
              hint={images[0].imageHint}
              className="max-w-[320px]"
            />
          </div>

          <div className="space-y-4 hidden md:block">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Platform</p>
              <p className="text-lg font-light">iOS / Android</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Focus</p>
              <p className="text-lg font-light leading-snug">Mental Health, Community, Emotional Safety</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why I Built This */}
      <section className="section-padding bg-card border-y border-border/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-5xl md:text-7xl mb-12 italic text-foreground/90">
            Witnessing, not advising.
          </h2>
          <div className="space-y-8 text-xl md:text-2xl font-light leading-relaxed text-muted-foreground max-w-2xl">
            <p>
              People don't always want advice. Sometimes they simply want someone to quietly witness what they're feeling.
            </p>
            <p>
              Existing wellness apps focus on private journaling or AI conversations. Social media encourages public validation. There is very little space between these extremes.
            </p>
            <p className="text-foreground">
              Ease It was designed to bridge that gap.
            </p>
          </div>
        </div>
      </section>

      {/* The Problem Infographic */}
      <section className="section-padding bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-24">
            <span className="text-primary font-medium tracking-widest text-xs uppercase mb-4 block">The Context</span>
            <h2 className="font-headline text-5xl md:text-6xl">The Landscape of Loneliness</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative items-start">
            <div className="text-center space-y-6">
              <div className="aspect-square bg-white shadow-sm rounded-full flex items-center justify-center p-8 mx-auto w-32">
                <p className="font-headline text-lg">Private Journaling</p>
              </div>
              <ArrowRight className="mx-auto rotate-90 md:rotate-0 text-muted-foreground/30" />
              <p className="text-muted-foreground font-light">Feels Lonely</p>
            </div>

            <div className="text-center space-y-6 md:pt-16">
              <div className="aspect-square bg-white shadow-sm rounded-full flex items-center justify-center p-8 mx-auto w-32 border-2 border-primary/20">
                <p className="font-headline text-lg text-primary">Ease It</p>
              </div>
              <p className="text-primary font-medium">The Opportunity</p>
            </div>

            <div className="text-center space-y-6">
              <div className="aspect-square bg-white shadow-sm rounded-full flex items-center justify-center p-8 mx-auto w-32">
                <p className="font-headline text-lg">Social Media</p>
              </div>
              <ArrowRight className="mx-auto rotate-90 md:rotate-0 text-muted-foreground/30" />
              <p className="text-muted-foreground font-light">Feels Performative</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Principles */}
      <section className="section-padding bg-secondary/20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="font-headline text-5xl md:text-6xl mb-4">Core Principles</h2>
            <p className="text-muted-foreground text-lg font-light">The foundation of every design decision.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Human Support", desc: "Support over Social Validation", icon: Heart },
              { title: "Anonymity", desc: "Anonymous Self Expression", icon: UserCircle },
              { title: "Safety", desc: "Emotional Safety by Default", icon: ShieldCheck },
              { title: "Progress", desc: "Growth without Pressure", icon: Target },
            ].map((p, i) => (
              <Card key={i} className="bg-white border-none shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-8 space-y-4">
                  <div className="p-3 bg-secondary/50 rounded-xl w-fit">
                    <p.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-headline text-xl mb-1">{p.title}</h3>
                    <p className="text-sm text-muted-foreground font-light leading-relaxed">{p.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Understanding Users - Insights */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto space-y-32">
          <div className="text-center">
            <h2 className="font-headline text-5xl md:text-6xl mb-8">Authentic Voices</h2>
            <p className="text-xl font-light text-muted-foreground">Moving beyond personas into real human frustrations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              "I don't always want advice. I just want someone to know I'm struggling.",
              "I don't want people judging my face or my life when I'm at my lowest.",
              "Sometimes I'm too overwhelmed to read heavy stories. I need a filter.",
              "Social media feels like a stage. I need a sanctuary."
            ].map((quote, i) => (
              <div key={i} className="relative p-12 bg-white rounded-[2rem] shadow-sm border border-border/10">
                <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 opacity-10 font-headline text-9xl text-primary">"</div>
                <p className="text-2xl font-light italic leading-relaxed text-foreground/80 relative z-10">{quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters of Design Decisions */}
      <div className="bg-background">
        <section className="section-padding border-t border-border/30">
          <div className="max-w-6xl mx-auto space-y-48">
            
            {/* Chapter 1 */}
            <div className="editorial-grid">
              <div className="col-span-12 md:col-span-5 space-y-8">
                <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 rounded-full px-4 py-1">Chapter 01</Badge>
                <h3 className="font-headline text-4xl md:text-6xl leading-tight">Support Instead of Validation</h3>
                <div className="space-y-6 text-lg font-light text-muted-foreground">
                  <p><strong className="text-foreground font-medium block mb-2">The Problem</strong> Traditional 'Likes' trigger dopamine loops but create performance anxiety. Users fear sharing pain because they might get "low engagement."</p>
                  <p><strong className="text-foreground font-medium block mb-2">The Decision</strong> Replaced likes with 'Hugs'. Hugs are non-countable for other users, removing the metric of popularity.</p>
                  <p><strong className="text-foreground font-medium block mb-2">Impact</strong> Users shared 40% more vulnerable thoughts compared to the initial MVP that had standard likes.</p>
                </div>
              </div>
              <div className="col-span-12 md:col-span-7 flex justify-center items-center">
                <MockupDevice src={images[0].imageUrl} alt="Community Feed" hint="app community feed" />
              </div>
            </div>

            {/* Chapter 2 */}
            <div className="editorial-grid flex flex-col-reverse md:grid">
              <div className="col-span-12 md:col-span-7 flex justify-center items-center">
                <MockupDevice src={images[2].imageUrl} alt="Emotion Picker" hint="emotion selection interface" />
              </div>
              <div className="col-span-12 md:col-span-5 space-y-8 md:pl-12">
                <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 rounded-full px-4 py-1">Chapter 02</Badge>
                <h3 className="font-headline text-4xl md:text-6xl leading-tight">Reducing Blank Page Anxiety</h3>
                <div className="space-y-6 text-lg font-light text-muted-foreground">
                  <p><strong className="text-foreground font-medium block mb-2">The Problem</strong> When users are overwhelmed, they struggle to find words to begin journaling.</p>
                  <p><strong className="text-foreground font-medium block mb-2">The Decision</strong> Leading with Emotion Selection. By picking a color and a core emotion first, the app primes the user's reflection process.</p>
                  <p><strong className="text-foreground font-medium block mb-2">Impact</strong> Reduced time-to-first-sentence by 25 seconds during user testing sessions.</p>
                </div>
              </div>
            </div>

            {/* Chapter 3 */}
            <div className="editorial-grid">
              <div className="col-span-12 md:col-span-5 space-y-8">
                <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 rounded-full px-4 py-1">Chapter 03</Badge>
                <h3 className="font-headline text-4xl md:text-6xl leading-tight">The Anonymous Identity</h3>
                <div className="space-y-6 text-lg font-light text-muted-foreground">
                  <p><strong className="text-foreground font-medium block mb-2">The Problem</strong> Profile photos create bias and make users feel watched. People want to be known for their journey, not their face.</p>
                  <p><strong className="text-foreground font-medium block mb-2">The Decision</strong> The Aura Generator. Every user is represented by a shifting gradient based on their emotional history.</p>
                  <p><strong className="text-foreground font-medium block mb-2">Impact</strong> Users felt "truly safe" to be honest, knowing their professional or social identity was detached from their reflection.</p>
                </div>
              </div>
              <div className="col-span-12 md:col-span-7 flex justify-center items-center">
                <MockupDevice src={images[1].imageUrl} alt="Aura Generator" hint="abstract profile avatar" />
              </div>
            </div>

          </div>
        </section>
      </div>

      {/* Comparison Table */}
      <section className="section-padding bg-card">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="font-headline text-5xl md:text-6xl mb-4">Shifting the Paradigm</h2>
            <p className="text-muted-foreground font-light text-lg">How Ease It differs from traditional social experiences.</p>
          </div>
          
          <div className="overflow-hidden rounded-[2rem] shadow-sm border border-border/20 bg-white">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="py-6 px-8 text-xs uppercase tracking-widest font-bold">Traditional Apps</TableHead>
                  <TableHead className="py-6 px-8 text-xs uppercase tracking-widest font-bold text-primary">Ease It</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ["Likes", "Hugs (Non-Countable)"],
                  ["Followers", "Shared Journeys"],
                  ["Face Photos", "Dynamic Auras"],
                  ["Mandatory Profiles", "Privacy-First Anonymity"],
                  ["Public Metrics", "Private Habit Calendar"],
                  ["Triggering Feeds", "Sensitive Content Toggles"],
                ].map(([trad, ease], i) => (
                  <TableRow key={i}>
                    <TableCell className="py-6 px-8 font-light text-muted-foreground">{trad}</TableCell>
                    <TableCell className="py-6 px-8 font-medium text-foreground">{ease}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Design System Preview */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="editorial-grid">
            <div className="col-span-12 md:col-span-4 space-y-8">
              <span className="text-primary font-medium tracking-widest text-xs uppercase block">Visual Craft</span>
              <h2 className="font-headline text-5xl">The Visual Language</h2>
              <p className="text-muted-foreground font-light text-lg">Calm by design. Every pixel was chosen to lower the user's heart rate.</p>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-background border border-border shadow-inner" title="Warm Cream" />
                <div className="w-12 h-12 rounded-full bg-primary" title="Trust Blue" />
                <div className="w-12 h-12 rounded-full bg-accent" title="Sky Blue" />
                <div className="w-12 h-12 rounded-full bg-foreground" title="Text Black" />
              </div>
            </div>
            <div className="col-span-12 md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
              {[
                { label: "Typography", val: "Playfair / Inter" },
                { label: "Spacing", val: "8px Grid" },
                { label: "Corners", val: "24px Radius" },
                { label: "Icons", val: "2pt Stroke" },
                { label: "Motion", val: "Ease-in-out" },
                { label: "Shadows", val: "Subtle Depth" },
              ].map((item, i) => (
                <div key={i} className="p-6 border border-border/10 rounded-2xl bg-white shadow-sm">
                  <p className="text-xs uppercase tracking-widest text-primary font-bold mb-2">{item.label}</p>
                  <p className="font-headline text-xl">{item.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Polishing Tool Integration */}
      <PolishingTool />

      {/* Learnings */}
      <section className="section-padding bg-foreground text-background">
        <div className="max-w-4xl mx-auto space-y-16">
          <h2 className="font-headline text-5xl md:text-7xl italic">Reflection.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="font-headline text-2xl text-primary-foreground/90">Function over Convention</h3>
              <p className="font-light text-lg leading-relaxed opacity-80">
                Designing for emotional wellbeing required questioning common interface conventions instead of adopting them. Small interaction decisions, such as replacing Likes with Hugs or analytics with habit tracking, had a larger emotional impact than adding new features.
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="font-headline text-2xl text-primary-foreground/90">Safety is Product Design</h3>
              <p className="font-light text-lg leading-relaxed opacity-80">
                Emotional safety isn't a feature; it's a foundation. Building a product where users can be vulnerable means designing friction back into the experience—asking "Are you ready to share?" isn't a hurdle, it's a gesture of care.
              </p>
            </div>
          </div>
          
          <div className="pt-24 border-t border-background/10 text-center">
            <p className="text-muted-foreground uppercase tracking-widest text-xs mb-8">Crafted by</p>
            <h4 className="font-headline text-3xl md:text-5xl">Your Name</h4>
            <p className="mt-4 opacity-50 font-light">Product Designer • 2024</p>
          </div>
        </div>
      </section>

      {/* Quick Footer Navigation */}
      <footer className="py-12 px-6 border-t border-border/30 bg-background text-center">
        <div className="flex justify-center gap-12 text-xs uppercase tracking-widest font-bold text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Portfolio</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-primary transition-colors">Resume</a>
        </div>
      </footer>
    </main>
  );
}
