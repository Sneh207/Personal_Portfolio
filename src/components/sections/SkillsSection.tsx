import { SectionHeading } from "@/components/SectionHeading";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    title: "Backend",
    skills: ["Python", "FastAPI", "Spring Boot", "Maven"],
  },
  {
    title: "AI / ML",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "LLMs"],
  },
  {
    title: "Tools",
    skills: ["Git", "MySQL", "MongoDB", "Figma", "Canva"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-secondary/30 scroll-mt-24">
      <div className="container">
        <SectionHeading title="Skills & Technologies" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              data-reveal
              className="reveal-item"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm bg-background border border-border rounded-md text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
