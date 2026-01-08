import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";

const experiences = [
  {
    role: "Generative AI Co-Head",
    company: "Artificial Intelligence Society, Bennett University",
    duration: "Oct 2025 - Present",
    description:
      "Co-leading generative AI projects, research, and workshops to drive hands-on learning and real-world impact.",
  },
  {
    role: "Batch Representative",
    company: "Bennett University",
    duration: "Sept 2024 - Present",
    description:
      "Acting as a liaison between students and faculty to ensure smooth academic coordination and issue resolution.",
  },
  {
    role: "Core Member",
    company: "Career Advancement Committee, Bennett University",
    duration: "Apr 2025 - Present",
    description:
      "Collaborated with committee members on structuring long-term career advancement objectives.",
  },
  {
    role: "Junior Core Member - Research",
    company: "Mobilon, Bennett University",
    duration: "Jan 2025 - Aug 2025",
    description:
      "Participated in research ideation, background study, and structured documentation for ongoing projects.",
  },
];

export function ExperienceSection() {
  const [progressRatio, setProgressRatio] = useState(0);
  const entryRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index ?? 0);
            const ratio = (index + 1) / experiences.length;
            setProgressRatio((prev) => Math.max(prev, ratio));
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.35,
        rootMargin: "0px 0px -15% 0px",
      }
    );

    entryRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-20 lg:py-24 scroll-mt-24">
      <div className="container">
        <SectionHeading title="Work Experience" />
        <div className="relative pl-10 timeline-track">
          <div
            className="timeline-progress"
            style={{ transform: `scaleY(${Math.min(progressRatio || 0, 1)})` }}
          />
          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <div
                key={exp.role}
                data-reveal
                data-reveal-delay={index * 120}
                className="relative pb-10 last:pb-0 reveal-item"
                data-index={index}
                ref={(el) => {
                  entryRefs.current[index] = el;
                }}
              >
                <div className="absolute left-0 top-2 w-3 h-3 -translate-x-[25px] rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.5)]" />
                <div className="space-y-2 pl-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-accent font-medium">{exp.company}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
