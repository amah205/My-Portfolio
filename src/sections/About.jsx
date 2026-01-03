import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import React from "react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable scalable code thats stands the test of time",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Staying ahead with the latest technogies and best practices.",
  },
];

function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-[var(--color-primary)] text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] leading-tight animate-fade-in animation-delay-100">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>
            <div className="space-y-4 text-[var(--color-muted-foreground)] animate-fade-in animation-delay-200">
              <p>
                I am a passionate Software Engineer dedicated to bringing
                designs to life through clean, functional code. Specializing in
                React, Next.js, and TypeScript, I focus on building interactive
                and type-safe applications that bridge the gap between complex
                logic and intuitive user experiences.
              </p>
              <p>
                Having collaborated on various projects, I thrive in team
                environments and enjoy solving the technical challenges that
                come with modern web development. From real-time data tracking
                to seamless e-commerce flows, I am committed to writing robust
                code that prioritizes the user.
              </p>
              <p>
                This portfolio is a living reflection of my growth. I am
                constantly upscaling my tech journey and will continue to update
                these projects as I master new technologies and push the
                boundaries of what I can build.
              </p>
            </div>
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-[var(--color-foreground)]">
                "My mission is to create digital experience that are not just
                functional, but truly delightful - products that users love to
                use and developers love to maintain"
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl group animate-fade-in "
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)] flex items-center justify-center mb-4">
                  {" "}
                  <item.icon className="w-6 h-6 " />{" "}
                </div>
                <h3 className="text-lg font-semibold mb-2 "> {item.title} </h3>
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  {" "}
                  {item.description}{" "}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
