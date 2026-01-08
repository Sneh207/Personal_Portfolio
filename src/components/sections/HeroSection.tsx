import { useEffect, useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactEmail = "hello@example.com";
const resumeLink = "/Sneh_Gupta_Resume.pdf";
const typingPhrases = [
  "a Fullstack Developer",
  "an AI/ML Enthusiast",
  "a Problem Solver",
];

export function HeroSection() {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopIndex, setLoopIndex] = useState(0);

  useEffect(() => {
    const currentPhrase = typingPhrases[loopIndex % typingPhrases.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayText === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setLoopIndex((prev) => (prev + 1) % typingPhrases.length);
      }, 300);
    } else {
      timeout = setTimeout(() => {
        const nextText = isDeleting
          ? currentPhrase.substring(0, displayText.length - 1)
          : currentPhrase.substring(0, displayText.length + 1);
        setDisplayText(nextText);
      }, isDeleting ? 50 : 100);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, loopIndex]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    const headerOffset = 80;
    const elementPosition = target.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = Math.max(elementPosition - headerOffset, 0);

    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left order-2 md:order-1">
            <p className="text-accent font-medium mb-4" data-reveal>
              Hello, I&apos;m
            </p>
            <h1
              data-reveal
              data-reveal-delay="100"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            >
              Sneh Gupta
            </h1>
            <h2
              data-reveal
              data-reveal-delay="200"
              className="text-xl md:text-2xl text-primary mb-6 min-h-8"
            >
              <span
                className="inline-flex items-center"
                aria-live="polite"
                aria-atomic="true"
              >
                {displayText}
                <span className="w-0.5 h-6 bg-primary/80 ml-1 animate-pulse" />
              </span>
            </h2>
            <p
              data-reveal
              data-reveal-delay="260"
              className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-xl mx-auto md:mx-0"
            >
            I build scalable web products with 
            clean UI/UX, robust backend systems, 
            and practical AI integration.
            </p>
            <div
              data-reveal
              data-reveal-delay="320"
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <Button className="group" asChild>
                <a href={resumeLink} download target="_blank" rel="noreferrer">
                  Download CV
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button variant="outline" className="group" asChild>
                <a href={`mailto:${contactEmail}`}>
                  <Mail className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                  Get in Touch
                </a>
              </Button>
            </div>
          </div>
          <div
            className="flex justify-center order-1 md:order-2"
            data-reveal
            data-reveal-delay="220"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-secondary rounded-full border-2 border-primary/20" />
              <div className="absolute inset-2 bg-muted rounded-full flex items-center justify-center overflow-hidden shadow-[0_20px_60px_hsl(var(--primary)/0.15)]">
                <span className="text-6xl md:text-7xl text-muted-foreground/80">👤</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
