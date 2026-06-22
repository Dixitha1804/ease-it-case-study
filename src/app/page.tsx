'use client';

import { MockupDevice } from '@/components/case-study/MockupDevice';
import { FloatingNav } from '@/components/case-study/FloatingNav';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Quote, ChevronRight } from 'lucide-react';

export default function EaseItCaseStudy() {
  const images = PlaceHolderImages;

  return (
    <main className="min-h-screen bg-[#FDFBF7] selection:bg-primary/10 relative overflow-x-hidden font-body">
      {/* Background Cloud Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-5%] right-[-5%] w-[60vw] h-[60vw] bg-[#4E88CB]/15 blur-[120px] rounded-full animate-drift-slow" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#4E88CB]/10 blur-[140px] rounded-full animate-drift" />
        <div className="absolute top-[35%] left-[10%] w-[35vw] h-[35vw] bg-accent/20 blur-[130px] rounded-full animate-drift-slow opacity-40" />
      </div>

      <FloatingNav />
      
      {/* Hero Section - Mockup on Left */}
      <section className="relative pt-48 pb-24 px-6 md:px-[8vw] min-h-[90vh] flex flex-col justify-center z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Mockup on the Left */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[280px]">
              <MockupDevice 
                src="/images/main-screen-ease-it-1.png" 
                alt="ease it app mockup" 
                className="w-full rotate-x-[4deg] rotate-y-[-8deg]"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-7 space-y-16">
            <div className="space-y-12">
              <div className="space-y-2">
                <h1 className="font-headline text-5xl md:text-7xl font-semibold tracking-tighter text-foreground lowercase mb-8">
                  ease it
                </h1>
              </div>
              
              <div className="space-y-8">
                <h2 className="font-headline text-3xl md:text-5xl font-semibold tracking-tight text-foreground/90 leading-[1.1]">
                  Share. Connect.<br />
                  <span className="text-[#4E88CB]">Breath.</span>
                </h2>
                <div className="max-w-[480px]">
                  <p className="text-xl md:text-[22px] text-muted-foreground font-body font-light leading-relaxed">
                    A safe space for your thoughts, feelings, and moments.
                  </p>
                </div>
              </div>
            </div>

            {/* Role Summary Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16 border-t border-foreground/5">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4 opacity-60">Role</p>
                <p className="text-lg font-medium">Product Designer</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4 opacity-60">Duration</p>
                <p className="text-lg font-medium">4 weeks</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4 opacity-60">Platform</p>
                <p className="text-lg font-medium">Mobile App</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4 opacity-60">Focus</p>
                <p className="text-lg font-medium leading-tight text-balance">Mental Wellbeing · Community · Emotional Safety</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section id="overview" className="section-padding bg-transparent relative z-10 border-y border-border/10">
        <div className="max-w-5xl mx-auto space-y-10">
          <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">The Overview</Badge>
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-foreground leading-[1.2] tracking-tight">
            A safe space to share stories, find inspiration, and protect your peace.
          </h2>
          <div className="space-y-10 text-xl md:text-2xl font-light leading-relaxed text-muted-foreground max-w-4xl">
            <p>
              <strong className="font-bold text-foreground">ease it</strong> is a wellbeing platform where users can privately reflect, anonymously share their stories, and find support without compromising their peace.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="section-padding bg-transparent relative z-10 border-b border-border/10">
        <div className="max-w-5xl mx-auto space-y-32">
          {/* Problem Statement */}
          <div className="space-y-10">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">The Problem</Badge>
            <h2 className="font-headline text-4xl md:text-6xl font-bold leading-[1.2] tracking-tight text-foreground">
              Existing wellbeing apps support reflection and guided help, but often miss genuine human connection and peer understanding.
            </h2>
          </div>

          {/* Diagram Structure */}
          <div className="space-y-16">
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground/60">Existing Wellbeing Experiences</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
              <div className="flex flex-col gap-4 p-8 rounded-[2.5rem] bg-white/40 backdrop-blur-sm border border-border/20 transition-all hover:bg-white/60">
                <span className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Journaling Apps</span>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-medium">Private Reflections</span>
                  <ArrowRight className="h-5 w-5 text-primary/30" />
                  <span className="text-xl font-light text-muted-foreground">Self-Contained</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 p-8 rounded-[2.5rem] bg-white/40 backdrop-blur-sm border border-border/20 transition-all hover:bg-white/60">
                <span className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Guided Conversations</span>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-medium">Structured Conversations</span>
                  <ArrowRight className="h-5 w-5 text-primary/30" />
                  <span className="text-xl font-light text-muted-foreground">Clinical Flow</span>
                </div>
              </div>
            </div>

            <div className="text-center pt-8">
              <p className="text-xl md:text-2xl font-light italic text-muted-foreground">
                "Misses the feeling of being heard, understood, and supported."
              </p>
            </div>
          </div>

          {/* Opportunity Section */}
          <div className="relative p-12 md:p-24 rounded-[4rem] bg-white border border-border/40 shadow-sm overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-all duration-700" />
            
            <div className="relative z-10 space-y-12">
              <h3 className="font-headline text-[10px] uppercase tracking-[0.4em] font-bold text-primary">Opportunity</h3>
              <p className="font-headline text-3xl md:text-5xl font-bold leading-[1.1] tracking-tight text-foreground max-w-4xl">
                A missing middle between <span className="text-primary/60 text-primary">private reflection</span> and <span className="text-primary/60 text-primary">guided conversations</span>.
              </p>
              
              <div className="pt-16 border-t border-border/10 flex items-center justify-between gap-8">
                <p className="font-headline text-4xl md:text-7xl font-bold lowercase tracking-tighter">
                  ease it <span className="text-muted-foreground font-light text-lg md:text-2xl uppercase font-body tracking-[0.3em] ml-4">fills this gap.</span>
                </p>
                <div className="hidden md:block h-px flex-1 bg-border/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Insights Section */}
      <section id="insights" className="section-padding bg-transparent relative z-10 border-b border-border/10">
        <div className="max-w-5xl mx-auto space-y-24">
          <div className="space-y-10">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">Key Insights</Badge>
            <h2 className="font-headline text-4xl md:text-6xl font-bold leading-[1.2] tracking-tight text-foreground">
              Based on user research and interviews, a clear pattern emerged in how people experience sharing personal thoughts online for support and connection.
            </h2>
          </div>

          {/* User Quotes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              "I don’t always want advice. Sometimes I just want someone to know.",
              "I don’t want people judging my face.",
              "Heavy content can make difficult days worse.",
              "Traditional social metrics feel like a performance."
            ].map((quote, i) => (
              <div key={i} className="relative p-12 rounded-[3rem] bg-white border border-border/40 shadow-sm transition-all hover:shadow-md group">
                <Quote className="absolute top-8 left-8 h-8 w-8 text-primary/10 transition-colors group-hover:text-primary/20" />
                <p className="relative z-10 text-2xl md:text-3xl font-light leading-snug text-foreground/80 italic pt-8">
                  "{quote}"
                </p>
              </div>
            ))}
          </div>

          {/* Pattern Observed Block */}
          <div className="p-12 md:p-20 rounded-[4rem] bg-foreground text-background space-y-10 shadow-2xl">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary-foreground/40">Common pattern observed</span>
              <p className="text-2xl md:text-4xl font-light leading-relaxed opacity-90 text-balance">
                Users want <strong className="font-bold text-white">emotional expression</strong> and <strong className="font-bold text-white">peer support</strong>, but feel restricted by judgment, exposure anxiety, and overwhelming content environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Principles Section */}
      <section id="principles" className="section-padding bg-transparent relative z-10 border-b border-border/10">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="space-y-10">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">Design Principles</Badge>
            <h2 className="font-headline text-4xl md:text-6xl font-bold leading-[1.2] tracking-tight text-foreground">
              The core principles that shaped every design decision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Principle 1 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-8 hover:shadow-md transition-all duration-500 group">
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <span className="text-primary font-bold font-headline text-sm">01</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">Human Support Over Validation</h3>
                <p className="text-lg font-light leading-relaxed text-muted-foreground">
                  People often just need to feel heard. Interactions focus on empathy and support, not comparison or popularity.
                </p>
              </div>
            </div>

            {/* Principle 2 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-8 hover:shadow-md transition-all duration-500 group">
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <span className="text-primary font-bold font-headline text-sm">02</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">Anonymous Self-Expression</h3>
                <p className="text-lg font-light leading-relaxed text-muted-foreground">
                  Users can express themselves freely without revealing personal identity, ensuring comfort and openness.
                </p>
              </div>
            </div>

            {/* Principle 3 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-8 hover:shadow-md transition-all duration-500 group">
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <span className="text-primary font-bold font-headline text-sm">03</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">User-Controlled Experience</h3>
                <p className="text-lg font-light leading-relaxed text-muted-foreground">
                  Every choice stays with the user, from private reflection to sharing and interaction preferences.
                </p>
              </div>
            </div>

            {/* Principle 4 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-8 hover:shadow-md transition-all duration-500 group">
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <span className="text-primary font-bold font-headline text-sm">04</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">Emotional Safety by Default</h3>
                <p className="text-lg font-light leading-relaxed text-muted-foreground">
                  Interactions are built to protect emotional safety, letting users control sensitive content, advice, and comments on their posts.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 text-center border-t border-border/10">
            <p className="text-xl md:text-2xl font-light italic text-muted-foreground">
              "These principles guided every interaction decision"
            </p>
          </div>
        </div>
      </section>

      {/* Core User Flow Section */}
      <section id="flow" className="section-padding bg-transparent relative z-10 border-b border-border/10">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="space-y-10">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">Core User Flow</Badge>
            <h2 className="font-headline text-4xl md:text-6xl font-bold leading-[1.2] tracking-tight text-foreground">
              A journey from private reflection <br className="hidden md:block" />
              <span className="text-primary/60 italic">to community connection.</span>
            </h2>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 md:gap-6 items-start">
              {[
                { title: "Reflect", detail: "Initiate sharing" },
                { title: "Choose Emotion", detail: "Incl. custom emotions" },
                { title: "Write", detail: "Narrate thoughts" },
                { title: "Review", detail: "Final verification" },
                { title: "Decide", detail: "Private / Share" },
                { title: "Safety Layer", detail: "Final boundary" },
                { title: "Community", detail: "Find support" }
              ].map((step, i) => (
                <div key={i} className="relative group">
                  {/* The Box */}
                  <div className="p-6 rounded-3xl bg-white border border-border/40 shadow-sm transition-all duration-500 hover:shadow-md hover:border-primary/20 flex flex-col gap-3 min-h-[140px] relative z-10">
                    <span className="text-[10px] font-bold font-headline text-primary/40 uppercase tracking-widest block">{i + 1}</span>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold font-headline text-foreground leading-tight">{step.title}</h4>
                      <p className="text-xs font-light text-muted-foreground leading-relaxed">{step.detail}</p>
                    </div>
                  </div>

                  {/* The Connector (Arrows) */}
                  {i < 6 && (
                    <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                      <ChevronRight className="h-4 w-4 text-primary/20" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="pt-8 text-center border-t border-border/10">
            <p className="text-xl md:text-2xl font-light italic text-muted-foreground">
              "Designed for conscious, intentional sharing."
            </p>
          </div>
        </div>
      </section>

      {/* Design Decisions Section */}
      <section id="decisions" className="section-padding bg-transparent relative z-10 border-b border-border/10">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="space-y-10">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">Design Decisions</Badge>
            <h2 className="font-headline text-4xl md:text-6xl font-bold leading-[1.2] tracking-tight text-foreground max-w-4xl">
              These decisions define how <span className="text-primary">ease it</span> removes emotional pressure and creates a safe space for expression and connection.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Decision 1 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-6 hover:shadow-md transition-all duration-500 group flex flex-col">
              <div className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">01. Identity</div>
              <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">Anonymous Identity System</h3>
              <p className="text-lg font-light leading-relaxed text-muted-foreground flex-1">
                No face photos or follower counts. Users are represented through “Auras” and “Journey Following” instead of social identity.
              </p>
              <div className="pt-6 border-t border-border/10">
                <p className="text-sm font-medium text-primary/80">👉 Reduces identity pressure and comparison culture</p>
              </div>
            </div>

            {/* Decision 2 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-6 hover:shadow-md transition-all duration-500 group flex flex-col">
              <div className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">02. Validation</div>
              <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">Support Over Validation</h3>
              <p className="text-lg font-light leading-relaxed text-muted-foreground flex-1">
                Reactions are replaced with “Hugs.” No likes, rankings, or engagement hierarchy.
              </p>
              <div className="pt-6 border-t border-border/10">
                <p className="text-sm font-medium text-primary/80">👉 Shifts focus from validation to emotional acknowledgment</p>
              </div>
            </div>

            {/* Decision 3 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-6 hover:shadow-md transition-all duration-500 group flex flex-col">
              <div className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">03. Control</div>
              <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">User-Controlled Expression</h3>
              <p className="text-lg font-light leading-relaxed text-muted-foreground flex-1">
                Users can turn comments on/off per post or choose “just be heard” mode.
              </p>
              <div className="pt-6 border-t border-border/10">
                <p className="text-sm font-medium text-primary/80">👉 Gives full control over emotional exposure and vulnerability</p>
              </div>
            </div>

            {/* Decision 4 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-6 hover:shadow-md transition-all duration-500 group flex flex-col">
              <div className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">04. Safety</div>
              <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">Safety Before Sharing</h3>
              <p className="text-lg font-light leading-relaxed text-muted-foreground flex-1">
                Sensitive content tagging before posting + viewer-side content filters.
              </p>
              <div className="pt-6 border-t border-border/10">
                <p className="text-sm font-medium text-primary/80">👉 Prevents emotional triggering in community spaces</p>
              </div>
            </div>

            {/* Decision 5 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-6 hover:shadow-md transition-all duration-500 group flex flex-col">
              <div className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">05. Flow</div>
              <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">Emotion-First Reflection Flow</h3>
              <p className="text-lg font-light leading-relaxed text-muted-foreground flex-1">
                Users select their emotion before writing, with a flexible journaling space and review step.
              </p>
              <div className="pt-6 border-t border-border/10">
                <p className="text-sm font-medium text-primary/80">👉 Reduces blank-page anxiety and emotional overwhelm</p>
              </div>
            </div>

            {/* Decision 6 */}
            <div className="p-10 rounded-[3rem] bg-white border border-border/40 shadow-sm space-y-6 hover:shadow-md transition-all duration-500 group flex flex-col">
              <div className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">06. Moderation</div>
              <h3 className="text-2xl font-bold font-headline leading-tight text-foreground">Frictionless Moderation</h3>
              <p className="text-lg font-light leading-relaxed text-muted-foreground flex-1">
                Simple 3-step reporting with immediate action, no long forms.
              </p>
              <div className="pt-6 border-t border-border/10">
                <p className="text-sm font-medium text-primary/80">👉 Protects users without adding stress during distress</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual System Section */}
      <section id="visuals" className="section-padding bg-transparent relative z-10 border-b border-border/10">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="space-y-10">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">Visual System</Badge>
            <h2 className="font-headline text-4xl md:text-6xl font-bold leading-[1.2] tracking-tight text-foreground">
              Designed to reduce cognitive <br className="hidden md:block" />
              and emotional load.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Color Palette */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-6">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">The Palette</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-6 p-6 rounded-[2.5rem] bg-white border border-border/40 shadow-sm group hover:shadow-md transition-all">
                    <div className="w-16 h-16 rounded-3xl bg-[#FBF5E7] border border-border/20 shadow-inner" />
                    <div>
                      <p className="text-lg font-bold">Cream Background</p>
                      <p className="text-sm text-muted-foreground font-mono">#FBF5E7</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 p-6 rounded-[2.5rem] bg-white border border-border/40 shadow-sm group hover:shadow-md transition-all">
                    <div className="w-16 h-16 rounded-3xl bg-[#277ED3] shadow-lg shadow-[#277ED3]/20" />
                    <div>
                      <p className="text-lg font-bold">Calming Blue</p>
                      <p className="text-sm text-muted-foreground font-mono">#277ED3</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 p-10 rounded-[3rem] bg-[#FBF5E7] border border-border/20">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/60">UI Philosophy</p>
                <h3 className="text-2xl font-bold font-headline leading-tight">Minimal, calm UI spacing</h3>
                <p className="text-lg font-light text-muted-foreground leading-relaxed">
                  Generous negative space and a soft color palette work together to lower anxiety levels and keep the focus on emotional clarity.
                </p>
              </div>
            </div>

            {/* Identity & Auras */}
            <div className="lg:col-span-7 space-y-12">
              <div className="relative aspect-[16/10] rounded-[4rem] overflow-hidden bg-white border border-border/40 shadow-xl group">
                {/* Aura Visual Box */}
                <div className="absolute inset-0 bg-[#FDFBF7]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-[#277ED3] to-[#4E88CB] blur-[80px] rounded-full animate-drift opacity-60" />
                
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-12 text-center space-y-6">
                  <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary/40">Identity System</p>
                  <h3 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight leading-tight">
                    Auras for Identity
                  </h3>
                  <p className="text-lg font-light text-muted-foreground max-w-md">
                    The <span className="text-primary font-medium italic">Art of Expression</span>. Instead of personal photos, users choose dynamic, generative auras that reflect their unique emotional journey.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 rounded-[3rem] border border-border/40 bg-white space-y-4">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-primary opacity-60">Headlines</p>
                  <p className="text-2xl font-headline font-semibold">Poppins</p>
                  <p className="text-sm text-muted-foreground">Sophisticated, warm, and approachable geometry.</p>
                </div>
                <div className="p-8 rounded-[3rem] border border-border/40 bg-white space-y-4">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-primary opacity-60">Body Text</p>
                  <p className="text-2xl font-body font-medium">Work Sans</p>
                  <p className="text-sm text-muted-foreground">Highly legible, professional, and contemporary.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section id="showcase" className="section-padding bg-transparent relative z-10 border-b border-border/10">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="space-y-10 text-center">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 rounded-full px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold">The Product</Badge>
            <h2 className="font-headline text-5xl md:text-8xl font-bold leading-[1.1] tracking-tighter text-foreground">
              Final Product Showcase
            </h2>
            <p className="text-xl md:text-2xl font-light text-muted-foreground max-w-2xl mx-auto">
              A comprehensive look at the ease it experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 items-start">
            <div className="space-y-12 pt-12">
              <MockupDevice 
                src={images.find(img => img.id === 'aura-mockup')?.imageUrl || ''} 
                alt="Aura Identity" 
                hint="aura screen"
                className="rotate-y-[8deg]"
              />
              <div className="px-8 text-center space-y-4">
                <h3 className="text-2xl font-bold font-headline">Aura Identity</h3>
                <p className="text-muted-foreground font-light">Dynamic, generative identity that evolves with your emotional journey.</p>
              </div>
            </div>
            
            <div className="space-y-12">
              <MockupDevice 
                src={images.find(img => img.id === 'journal-mockup')?.imageUrl || ''} 
                alt="Journal Interface" 
                hint="journal screen"
                className="scale-110"
              />
              <div className="px-8 text-center space-y-4">
                <h3 className="text-2xl font-bold font-headline">Conscious Journaling</h3>
                <p className="text-muted-foreground font-light">A minimalist space for deep reflection and intentional sharing.</p>
              </div>
            </div>

            <div className="space-y-12 pt-12">
              <MockupDevice 
                src={images.find(img => img.id === 'emotion-picker')?.imageUrl || ''} 
                alt="Emotion Picker" 
                hint="emotion screen"
                className="rotate-y-[-8deg]"
              />
              <div className="px-8 text-center space-y-4">
                <h3 className="text-2xl font-bold font-headline">Emotional Clarity</h3>
                <p className="text-muted-foreground font-light">Structured tools to help identify and navigate complex feelings.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reflection */}
      <section id="learnings" className="section-padding bg-foreground text-background relative z-10">
        <div className="max-w-4xl mx-auto space-y-20">
          <h2 className="font-headline text-6xl md:text-9xl font-bold opacity-90 tracking-tighter">Reflection.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-8">
              <h3 className="font-headline text-3xl font-semibold text-primary-foreground/90">Function Over Convention</h3>
              <p className="font-light text-xl leading-relaxed opacity-70">
                Designing for emotional wellbeing required questioning common social conventions. Small interaction decisions, such as removing public metrics, had a larger emotional impact than adding complex features.
              </p>
            </div>
            <div className="space-y-8">
              <h3 className="font-headline text-3xl font-semibold text-primary-foreground/90">Safety as a Foundation</h3>
              <p className="font-light text-xl leading-relaxed opacity-70">
                Emotional safety isn't a feature; it's the core architecture. Building a product where users can be vulnerable means designing friction back into the experience—asking "Are you ready?" is a gesture of profound care.
              </p>
            </div>
          </div>
          
          <div className="pt-32 border-t border-background/10 text-center">
            <p className="text-muted-foreground uppercase tracking-[0.4em] text-[10px] mb-10 opacity-50 font-bold">Case Study Crafted by</p>
            <h4 className="font-headline text-4xl md:text-6xl font-bold mb-4">Your Name</h4>
            <p className="opacity-40 font-light text-lg">Senior Product Designer • 2024</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-border/10 bg-background text-center relative z-10">
        <div className="flex justify-center gap-16 text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Portfolio</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-primary transition-colors">Email</a>
        </div>
      </footer>
    </main>
  );
}
