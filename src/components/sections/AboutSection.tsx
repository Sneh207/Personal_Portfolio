import { SectionHeading } from "@/components/SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-24 scroll-mt-24">
      <div className="container">
        <SectionHeading title="About Me" />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className="order-1 flex justify-center"
            data-reveal
            data-reveal-delay="120"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-muted rounded-full blur-2xl" />
              <div className="absolute inset-2 bg-muted rounded-full border-2 border-primary/30 flex items-center justify-center overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.35)]">
                <span className="text-6xl md:text-7xl text-muted-foreground/80">👤</span>
              </div>
            </div>
          </div>
          <div 
            className="order-2"
            data-reveal
            data-reveal-delay="60"
          >
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I’m Sneh Gupta, a developer with a strong interest in AI/ML and building meaningful
                digital experiences. I enjoy solving problems, exploring new technologies, and turning
                ideas into clean, functional solutions.
              </p>
              <p>
                I’m currently focused on strengthening my fundamentals, working on real-world projects,
                and continuously improving both my technical and design skills. I value clarity,
                scalability, and thoughtful user experience in everything I build.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
