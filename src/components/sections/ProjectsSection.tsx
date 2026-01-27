import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);

  return (
    <section id="projects" className="py-20 lg:py-24 scroll-mt-24">
      <div className="container">
        <SectionHeading
          title="Featured Projects"
        />
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              data-reveal
              data-reveal-delay={index * 80}
              className="group h-full p-6 lg:p-7 bg-card border border-border rounded-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 reveal-item flex flex-col"
            >
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                {project.title}
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    className="w-full sm:w-auto"
                    onClick={() => setActiveProject(project)}
                  >
                    Get Details
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>{activeProject?.title ?? project.title}</DialogTitle>
                    <DialogDescription>
                      {activeProject?.description ?? project.description}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="mt-4 space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(activeProject?.tags ?? project.tags).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <span className="h-1 w-40 rounded-full bg-gradient-to-r from-primary via-accent to-secondary shadow-[0_0_25px_rgba(99,102,241,0.5)]" />
        </div>
      </div>
    </section>
  );
}
