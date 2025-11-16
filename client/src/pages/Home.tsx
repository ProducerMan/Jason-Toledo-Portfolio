import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="container py-6 flex justify-between items-center">
          <Link href="/">
            <a className="text-xl font-bold hover:text-accent transition-colors">
              Jason Vega Toledo
            </a>
          </Link>
          <div className="flex gap-6">
            <Link href="/work">
              <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Work
              </a>
            </Link>
            <Link href="/about">
              <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 container py-20 md:py-32 flex flex-col justify-center">
        <div className="max-w-2xl space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Storyteller & Production Leader
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Bringing worlds to life through craft, vision, and collaborative leadership. Over fifteen years of experience in broadcast, animation, VFX, and production management.
            </p>
          </div>

          <div className="flex gap-4">
            <Link href="/work">
              <Button className="gap-2">
                View Work
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Featured Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 pt-20 border-t border-border">
          <div>
            <div className="text-3xl font-bold text-accent">15+</div>
            <div className="text-sm text-muted-foreground mt-2">Years of Experience</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent">Multiple</div>
            <div className="text-sm text-muted-foreground mt-2">Disciplines Mastered</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent">Creative</div>
            <div className="text-sm text-muted-foreground mt-2">Leadership Focus</div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Jason Vega Toledo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
