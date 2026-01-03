import { ArrowUpRight, Github } from "lucide-react";
import React from "react";
import AnimatedBorderButton from "../components/AnimatedBorderButton";

const projects = [
  {
    title: "Fast Pizza Co",
    description:
      "A sleek, high-performance pizza ordering application featuring a real-time menu, instant cart management, and order tracking.",

    image: "/public/projects/file_00000000dc6c71f4aad307f24fd54e06.png",
    tags: ["React", "Redux Toolkit", "Tailwind", "REST API"],
    link: "https://dishora-food-menu.vercel.app/",
    github: "https://github.com/amah205/Dishora-food-menu",
  },
  {
    title: "Crypto Pulse Tracker",
    description:
      "A real-time cryptocurrency monitoring tool that tracks market fluctuations, price trends, and portfolio performance using live market data.",
    image: "/public/projects/file_000000008714722f8a4cd28ed363a2dc.png",
    tags: ["React", "Chart.js", "REST API"],
    link: "https://crypto-tracker-kappa-sandy.vercel.app/",
    github: "https://github.com/amah205/CryptoTracker",
  },
  {
    title: "AI Writing Assistant",
    description:
      "A comprehensive financial analytics platform with real-time data visualization",
    image: "/public/projects/project4.png",
    tags: ["React", "Javascript", "Tailwind"],
    link: "#",
    github: "#",
  },
  {
    title: "Dishora Food Discovery",
    description:
      "A premium culinary exploration platform helping users discover and select top-rated dishes with a curated, high-visual interface.",
    image: "/public/projects/file_000000001e2872439ca0ae175d2cc369.png",
    tags: ["React", "Javascript", "Tailwind"],
    link: "https://food-desert-xi.vercel.app/",
    github: "https://github.com/amah205/Food-Desert",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Bg glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[var(--color-primary)] rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-[var(--color-highlight)] rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* section header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-[var(--color-primary)] text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mt-4 mb-6 animate-fade-in animation-delay-100">
            Projects that{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-[var(--color-muted-foreground)] animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-800 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card to-transparent opacity-60" />
                {/* Overlay link */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-[var(--color-primary)] transition-all hover:text-[var(--color-primary-foreground)]"
                  >
                    {" "}
                    <ArrowUpRight className="w-5 h-5" />{" "}
                  </a>
                  <a
                    href={project.github} // Correct: pointing to project.github
                    target="_blank" // Opens in a new tab
                    rel="noopener noreferrer" // Security best practice for external links
                    className="p-3 rounded-full glass hover:bg-[var(--color-primary)] transition-all hover:text-[var(--color-primary-foreground)]"
                  >
                    {" "}
                    <Github className="w-5 h-5" />{" "}
                  </a>
                </div>
              </div>
              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between ">
                  <h3 className="text-xl font-semibold hover:text-[var(--color-primary)]  transition-colors">
                    {" "}
                    {project.title}{" "}
                  </h3>

                  <ArrowUpRight className="w-5 h-5 text-[var(--color-muted-foreground)  group-hover:text-[var(--color-primary)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <p className="text-[var(--color-muted-foreground)] text-sm">
                  {" "}
                  {project.description}{" "}
                </p>
                <div className="flex flex-wrap gap-2">
                  {" "}
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-[var(--color-surface)] text-xs font-medium border border-[var(--color-border)] text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)] transition-all duration-300 hover:border-[var(--color-primary)]"
                    >
                      {" "}
                      {tag}{" "}
                    </span>
                  ))}{" "}
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* View All CTAs */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
}

export default Projects;
