import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useRef, useState, useEffect } from "react";

const projectsData: Record<
  string,
  {
    title: string;
    description: string;
    overview: string;
    problem: string;
    solution: string;
    tags: string[];
    features: string[];
    screenshots: string[];
    liveUrl?: string;
    githubUrl?: string;
  }
> = {
  "ecommerce-platform": {
    title: "E-Commerce Platform",
    description: "A full-featured online store with cart, payments, and admin dashboard.",
    overview:
      "A modern e-commerce solution built for small to medium businesses looking to establish their online presence with a professional, conversion-optimized storefront.",
    problem:
      "Small businesses struggle with expensive, complex e-commerce solutions that require technical expertise to manage and maintain.",
    solution:
      "Built a streamlined platform with an intuitive admin dashboard, seamless Stripe integration for payments, and a beautiful storefront that works across all devices.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe", "Redis", "Docker"],
    features: [
      "Product catalog with categories and search",
      "Shopping cart with persistent storage",
      "Secure checkout with Stripe",
      "Order management dashboard",
      "Inventory tracking",
      "Customer accounts and order history",
    ],
    screenshots: ["Screenshot 1", "Screenshot 2", "Screenshot 3", "Screenshot 4"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  "task-management": {
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates.",
    overview:
      "A real-time collaborative task management application designed for teams who need to stay synchronized across different time zones and work styles.",
    problem:
      "Remote teams often struggle with task visibility and real-time collaboration, leading to duplicated work and missed deadlines.",
    solution:
      "Developed a real-time task board with instant updates, smart notifications, and team analytics to keep everyone aligned and productive.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind", "WebSockets"],
    features: [
      "Real-time task updates",
      "Drag-and-drop task board",
      "Team workspaces",
      "Due date reminders",
      "Activity timeline",
      "Integration with Slack",
    ],
    screenshots: ["Screenshot 1", "Screenshot 2", "Screenshot 3"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  "analytics-dashboard": {
    title: "Analytics Dashboard",
    description: "Data visualization platform with interactive charts and reports.",
    overview:
      "A comprehensive analytics platform that transforms complex data into actionable insights through beautiful, interactive visualizations.",
    problem:
      "Organizations collect vast amounts of data but lack the tools to visualize and understand trends, making data-driven decisions difficult.",
    solution:
      "Created an intuitive dashboard with customizable widgets, real-time data processing, and export capabilities for stakeholder reporting.",
    tags: ["React", "D3.js", "Python", "FastAPI", "PostgreSQL", "AWS"],
    features: [
      "Interactive chart library",
      "Custom dashboard builder",
      "Real-time data streaming",
      "Automated report generation",
      "Role-based access control",
      "Data export in multiple formats",
    ],
    screenshots: ["Screenshot 1", "Screenshot 2", "Screenshot 3", "Screenshot 4", "Screenshot 5"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  "social-platform": {
    title: "Social Platform",
    description: "Community platform with posts, comments, and user profiles.",
    overview:
      "A community-focused social platform that brings people together around shared interests with thoughtful features designed for meaningful interactions.",
    problem:
      "Existing social platforms prioritize engagement metrics over genuine community building, leading to superficial interactions.",
    solution:
      "Built a platform focused on quality discussions with threaded comments, interest-based communities, and moderation tools for healthy conversations.",
    tags: ["React", "GraphQL", "MongoDB", "AWS", "Redis", "Socket.io"],
    features: [
      "User profiles and feeds",
      "Interest-based communities",
      "Threaded discussions",
      "Real-time notifications",
      "Content moderation tools",
      "Direct messaging",
    ],
    screenshots: ["Screenshot 1", "Screenshot 2", "Screenshot 3"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
};

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = id ? projectsData[id] : null;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const container = scrollRef.current;
    if (!container) return;
    const { scrollLeft, scrollWidth, clientWidth } = container;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    updateScrollState();
    const container = scrollRef.current;
    if (!container) return;
    container.addEventListener("scroll", updateScrollState);
    return () => container.removeEventListener("scroll", updateScrollState);
  }, [project?.screenshots.length]);

  const scrollScreenshots = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const offset = 320;
    container.scrollBy({
      left: direction === "left" ? -offset : offset,
      behavior: "smooth",
    });
  };

  const handleBackToProjects = () => {
    navigate("/#projects");
    setTimeout(() => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-32 pb-24">
          <div className="container text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              Project not found
            </h1>
            <Button variant="outline" onClick={handleBackToProjects}>
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="px-4">
            <button
              onClick={handleBackToProjects}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to <span className="text-accent">Projects</span></span>
            </button>
          </div>

          <div className="px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4 mb-16">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <Button>
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </Button>
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline">
                    <Github className="h-4 w-4" />
                    View Code
                  </Button>
                </a>
              )}
            </div>

            <div className="space-y-12">
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Overview
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.overview}
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  The Problem
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.problem}
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  The Solution
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.solution}
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Key Features
                </h2>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="pt-8 border-t border-border">
                <div className="flex flex-col gap-2 mb-6">
                  <h2 className="text-xl font-semibold text-foreground">Screenshots</h2>
                  <p className="text-sm text-muted-foreground">Swipe through product flows just like in the certificates carousel.</p>
                </div>
                <div className="relative group">
                  {canScrollLeft && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => scrollScreenshots("left")}
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-full w-12 rounded-none bg-gradient-to-r from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                  )}

                  <div
                    ref={scrollRef}
                    className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {project.screenshots.map((screenshot, index) => (
                      <div
                        key={index}
                        className="flex-shrink-0 w-72 aspect-video rounded-xl border border-border bg-secondary/60 snap-start flex items-center justify-center text-muted-foreground text-sm"
                      >
                        {screenshot}
                      </div>
                    ))}
                  </div>

                  {canScrollRight && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => scrollScreenshots("right")}
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-full w-12 rounded-none bg-gradient-to-l from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;