import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Technology",
    year: "2015 - 2019",
    description: "Graduated with honors. Focus on software engineering and web development.",
  },
];

const certifications = [
  { name: "AWS Certified Developer", issuer: "Amazon Web Services", year: "2023" },
  { name: "Professional Scrum Master I", issuer: "Scrum.org", year: "2022" },
  { name: "Meta Front-End Developer", issuer: "Meta", year: "2022" },
  { name: "Google Cloud Professional", issuer: "Google", year: "2021" },
  { name: "MongoDB Developer", issuer: "MongoDB University", year: "2021" },
];

export function EducationSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener("scroll", checkScroll);
      return () => ref.removeEventListener("scroll", checkScroll);
    }
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 280;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="education" className="py-20 lg:py-24 bg-secondary/30 scroll-mt-24">
      <div className="container">
        <SectionHeading title="Education & Certifications" />

        <div className="mb-16">
          <h3 className="text-lg font-semibold text-foreground mb-6 reveal-item" data-reveal>Education</h3>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                data-reveal
                data-reveal-delay={index * 120}
                className="p-6 bg-background border border-border rounded-lg hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 reveal-item"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                  <span className="text-sm text-primary font-medium">{edu.year}</span>
                </div>
                <p className="text-accent mb-2">{edu.institution}</p>
                <p className="text-muted-foreground text-sm">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-foreground mb-6 reveal-item" data-reveal>Certifications</h3>
          <div className="relative group">
            {canScrollLeft && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => scroll("left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-full w-12 rounded-none bg-gradient-to-r from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gradient-to-r hover:from-secondary/90"
              >
                <ChevronLeft className="h-8 w-8 text-foreground" />
              </Button>
            )}

            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory px-1"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  data-reveal
                  data-reveal-delay={index * 80}
                  className="flex-shrink-0 w-64 p-5 bg-background border border-border rounded-lg snap-start hover:border-primary/50 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-pointer group/card reveal-item"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">{cert.year}</span>
                    <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover/card:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="font-medium text-foreground mb-1">{cert.name}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              ))}
            </div>

            {canScrollRight && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => scroll("right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-full w-12 rounded-none bg-gradient-to-l from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gradient-to-l hover:from-secondary/90"
              >
                <ChevronRight className="h-8 w-8 text-foreground" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
