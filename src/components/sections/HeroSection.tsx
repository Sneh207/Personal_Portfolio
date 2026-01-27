import { useEffect, useState, useMemo } from "react";
import { Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Orb from "@/components/effects/Orb";
import { useTheme } from "@/hooks/useTheme";

const contactEmail = "hello@example.com";
const typingPhrases = [
  "a Fullstack Developer",
  "an AI/ML Enthusiast",
  "a Problem Solver",
];

export function HeroSection() {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopIndex, setLoopIndex] = useState(0);
  const { theme } = useTheme();

  const orbColors = useMemo(() => {
    if (theme === "dark") {
      return {
        primary: "#a855f7",
        secondary: "#7dd3fc",
        tertiary: "#312e81",
        background: "#020617",
      };
    }
    return {
      primary: "#8b5cf6",
      secondary: "#3b82f6",
      tertiary: "#312e81",
      background: "#f4f4ff",
    };
  }, [theme]);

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
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-12 md:pt-28 md:pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 -translate-y-8 sm:-translate-y-2 md:translate-y-6 lg:translate-y-10 scale-[0.95] sm:scale-[1] md:scale-[1.05]">
        <Orb
          hoverIntensity={0.65}
          rotateOnHover={true}
          hue={0}
          forceHoverState={false}
          backgroundColor={orbColors.background}
          colorSet={{
            primary: orbColors.primary,
            secondary: orbColors.secondary,
            tertiary: orbColors.tertiary,
          }}
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/70 via-background/90 to-background" />
      <div className="container relative z-10 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center space-y-5 sm:space-y-6">
          <div className="space-y-2">
            <p
              className="text-accent font-medium text-sm sm:text-base tracking-[0.08em]"
              data-reveal
            >
              Hello, I&apos;m
            </p>
            <h1
              data-reveal
              data-reveal-delay="100"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight"
            >
              Sneh Gupta
            </h1>
          </div>
          <h2
            data-reveal
            data-reveal-delay="200"
            className="text-xl md:text-2xl text-primary min-h-8 leading-relaxed tracking-wide"
          >
            <span className="inline-flex items-center" aria-live="polite" aria-atomic="true">
              {displayText}
              <span className="w-0.5 h-6 bg-primary/80 ml-2 animate-pulse" />
            </span>
          </h2>
          <p
            data-reveal
            data-reveal-delay="260"
            className="text-muted-foreground text-base md:text-lg leading-relaxed tracking-wide px-2 sm:px-0 max-w-xl mx-auto"
          >
            I build scalable web products with clean UI/UX, robust backends, and practical AI integration.
          </p>
          <div
            data-reveal
            data-reveal-delay="320"
            className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center w-full max-w-xs sm:max-w-none mx-auto"
          >
            <Button
              asChild
              className="group w-full sm:w-auto h-12 sm:h-14 px-6 text-sm sm:text-base font-semibold tracking-wide"
            >
              <a href="/Sneh_Gupta_Resume.pdf" download className="flex items-center gap-2 justify-center">
                Download CV
                <Download className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              variant="outline"
              className="group w-full sm:w-auto h-12 sm:h-14 px-6 text-sm sm:text-base font-semibold tracking-wide flex items-center gap-2 border-2"
              asChild
            >
              <a href={`mailto:${contactEmail}`} className="flex items-center gap-2 justify-center">
                <Mail className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                Get in Touch
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
