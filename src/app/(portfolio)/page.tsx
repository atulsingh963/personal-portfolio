import { FadeIn } from "@/components/shared/fade-in"
import { Button, buttonVariants } from "@/components/ui/button"
import { ArrowRight, Download, GitBranch as Github } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function PortfolioHome() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>

        <div className="container px-4 md:px-6 relative z-10 text-center">
          <FadeIn>
            <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium mb-6 glass">
              <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
              Available for new opportunities
            </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/70">
              Hi, I'm Atul Singh
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="mx-auto max-w-[700px] text-lg md:text-xl text-muted-foreground mb-10">
              AI Engineer & Full Stack Developer. I build exceptional digital experiences combining modern design, cutting-edge AI, and scalable architecture.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" className="rounded-full px-8 h-12 w-full sm:w-auto group">
              View Projects
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 w-full sm:w-auto glass group">
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Button>
          </FadeIn>

          <FadeIn delay={0.4} className="flex justify-center gap-4">
            <a 
              href="https://github.com/atulsingh" 
              target="_blank" 
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full hover:bg-white/10 hover:text-foreground transition-all")}
            >
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a 
              href="https://www.linkedin.com/in/atulsingh" 
              target="_blank" 
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full hover:bg-white/10 hover:text-foreground transition-all")}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin h-5 w-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              <span className="sr-only">LinkedIn</span>
            </a>
          </FadeIn>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-[30px] h-[50px] rounded-full border-2 border-muted-foreground flex justify-center p-2 glass">
            <div className="w-1 h-3 bg-foreground rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section Placeholder */}
      <section id="about" className="container px-4 md:px-6">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight mb-8">About Me</h2>
          <div className="glass p-8 rounded-2xl border">
            <p className="text-muted-foreground">More sections coming soon...</p>
          </div>
        </FadeIn>
      </section>
    </div>
  )
}
