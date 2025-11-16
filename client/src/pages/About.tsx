import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container py-6">
          <Link href="/">
            <a className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back
            </a>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-16 max-w-3xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">About</h1>
            <p className="text-xl font-semibold text-accent">
              Jason Vega Toledo
            </p>
          </div>

          <div className="prose prose-invert max-w-none space-y-6 text-lg leading-relaxed">
            <p className="text-muted-foreground">
              I'm Jason Vega Toledo, a storyteller at heart and a production leader by craft.
            </p>

            <p className="text-muted-foreground">
              For more than fifteen years, I've helped bring worlds to life, from grounded drama to high concept VFX, guiding teams through the art, science, and energy of making moving images.
            </p>

            <p className="text-muted-foreground">
              My path has never been linear.
            </p>

            <p className="text-muted-foreground">
              I've worked in broadcast, animation, VFX, design, and production management, learning every angle of how great stories get made. Today, as the Head of Production at Crafty Apes NY, I bring all those experiences together to mentor teams, build smarter workflows, and create environments where creativity can thrive without chaos.
            </p>

            <p className="text-muted-foreground">
              I believe in leadership that's human, direct, and collaborative. I believe in curiosity, experimentation, and finding better ways to solve old problems. And I'm constantly exploring how modern tools can reshape the way we create, not to replace artists, but to unlock new creativity.
            </p>

            <p className="text-muted-foreground">
              At my core, I love challenges that force growth. I love teams that push each other to be better. And I love the moment when something that felt impossible finally hits the screen.
            </p>

            <p className="text-muted-foreground">
              This portfolio is a snapshot of that journey - the work, the people, the ideas.
            </p>

            <p className="text-muted-foreground font-semibold">
              Thanks for being here.
            </p>
          </div>

          {/* Contact Section */}
          <div className="mt-12 pt-12 border-t border-border space-y-4">
            <h2 className="text-2xl font-semibold">Get in Touch</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <a
                  href="tel:917-531-4483"
                  className="text-lg text-accent hover:text-accent/80 transition-colors"
                >
                  917-531-4483
                </a>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <a
                  href="mailto:jay.vega3d@gmail.com"
                  className="text-lg text-accent hover:text-accent/80 transition-colors"
                >
                  jay.vega3d@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Jason Vega Toledo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
