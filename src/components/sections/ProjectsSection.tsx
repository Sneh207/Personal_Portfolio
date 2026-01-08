import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionHeading } from "@/components/SectionHeading";

const projects = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    description: "A full-featured online store with cart, payments, and admin dashboard.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
  },
  {
    id: "task-management",
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
  },
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    description: "Data visualization platform with interactive charts and reports.",
    tags: ["React", "D3.js", "Python", "FastAPI"],
  },
  {
    id: "social-platform",
    title: "Social Platform",
    description: "Community platform with posts, comments, and user profiles.",
    tags: ["React", "GraphQL", "MongoDB", "AWS"],
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 lg:py-24 scroll-mt-24">
      <div className="container">
        <SectionHeading
          title="Featured Projects"
        />
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to={`/project/${project.id}`}
              data-reveal
              data-reveal-delay={index * 80}
              className="group p-6 lg:p-7 bg-card border border-border rounded-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 reveal-item"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <ArrowUpRight className="h-5 w-5 text-accent group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
