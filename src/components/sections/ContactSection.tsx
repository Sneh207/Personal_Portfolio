import { Mail, Github, Linkedin } from "lucide-react";

const contactEmail = "hello@example.com";
const githubUrl = "https://github.com";
const linkedinUrl = "https://linkedin.com";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 min-h-screen flex items-center bg-secondary/30 scroll-mt-16">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto space-y-6">
          <h2
            data-reveal
            className="text-2xl md:text-3xl font-bold text-foreground reveal-item"
          >
            Get in Touch
          </h2>
          <p
            data-reveal
            data-reveal-delay="120"
            className="text-muted-foreground reveal-item"
          >
            Whether it’s a new product idea, collaboration, or just to say hi — I’d
            love to hear from you.
          </p>
        </div>
        <div
          data-reveal
          data-reveal-delay="200"
          className="flex flex-wrap justify-center items-center gap-6 mt-12 reveal-item"
        >
          <a
            href={`mailto:${contactEmail}`}
            className="group flex items-center justify-center w-16 h-16 rounded-full bg-background border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
            aria-label="Email"
          >
            <Mail className="h-7 w-7 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center w-16 h-16 rounded-full bg-background border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
            aria-label="GitHub"
          >
            <Github className="h-7 w-7 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center w-16 h-16 rounded-full bg-background border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-7 w-7 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </div>
      </div>
    </section>
  );
}