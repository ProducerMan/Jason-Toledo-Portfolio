import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Work() {
  const videos = [
    {
      id: "233215970",
      title: "ESPN Creative Works Spots",
      description: "A showcase of storytelling and production excellence",
    },
    {
      id: "116574737",
      title: "ESPN Quick Hits",
      description: "Demonstrating creative vision and technical mastery",
    },
  ];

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
      <main className="container py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Work</h1>
          <p className="text-lg text-muted-foreground">
            A selection of projects that showcase storytelling, production leadership, and creative vision.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {videos.map((video) => (
            <div key={video.id} className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <iframe
                  src={`https://player.vimeo.com/video/${video.id}`}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-2">{video.title}</h2>
                <p className="text-muted-foreground">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Commercial Work Section */}
        <div className="mt-20 pt-20 border-t border-border space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">Commercial Work</h2>
            <p className="text-lg text-muted-foreground mb-8">
              A curated collection of commercial and branded content.
            </p>
            <a
              href="https://vimeo.com/user3231220/genreel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity font-semibold"
            >
              View Commercial Reel on Vimeo
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>

        {/* Rigging Reel Section */}
        <div className="mt-20 pt-20 border-t border-border space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">Rigging Reel</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Technical expertise in rigging and 3D production.
            </p>
            <a
              href="https://vimeo.com/user3231220/riggingreel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity font-semibold"
            >
              View Rigging Reel on Vimeo
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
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
