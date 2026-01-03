import React from "react";
import Button from "../components/Button";
import {
  ArrowRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import AnimatedBorderButton from "../components/AnimatedBorderButton";

const skills = [
  "Javascript",
  "React",
  "tailwind CSS",
  "Figma",
  "Git",
  "Github Actions",
  "Vercel",
];

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="/public/file_00000000224c71f492d0d636159cdf91.png"
          alt="hero-image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-background)] via-[var(--color-background)]/80 opacity-20 to-[var(--color-background)]"></div>
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[var(--color-primary)]">
                <span className="w-2 h-2 bg-[var(--color-primary)] rounded-full animate-pulse" />
                Software Engineer + React Specialist
              </span>
            </div>
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Crafting{" "}
                <span className="text-[var(--color-primary)] glow-text">
                  digital
                </span>
                <br />
                experience
                <br />
                <span className="font-serif italic font-normal text-white">
                  Precision.
                </span>
              </h1>
              <p className="text-lg text-[var(--color-muted-foreground)] max-w-lg animate-fade-in animation-delay-200">
                Hi, I'm Possible - Aspering software engineer specializing in
                React, Next.js , and TypeScript. I build scalable, performant
                web applications that users love.
              </p>
            </div>
            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button size="lg">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>

              <AnimatedBorderButton>
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </div>
            {/* Social Limks */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-[var(--color-muted-foreground)]">
                Follow Me:
              </span>
              {[
                {
                  icon: Github,
                  href: "https://github.com/amah205?tab=repositories",
                },
                { icon: Linkedin, href: "https://www.linkedin.com/feed/" },
                { icon: Twitter, href: "https://x.com/home" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href} // Use curly braces, NO quotes
                  target="_blank" // Add this to open in a new tab
                  rel="noreferrer" // Best practice for security
                  className="p-2 rounded-full glass hover:bg-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all duration-300 "
                >
                  {" "}
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}

          <div className="relative animate-fade-in animation-delay-300">
            {/* Profile image */}
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--color-primary)] via-transparent to-[var(--color-primary)] blur-2xl animate-pulse " />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/public/file_00000000224c71f492d0d636159cdf91.png"
                  alt="Possible"
                  className="w-full aspect-[4/5] object-cover rounded-2xl "
                />
                {/* floating badge */}
                <div className="absolute -bottom-4 -right-4 bg-[var(--color-primary)] rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for Work{" "}
                    </span>
                  </div>
                </div>
                {/* Stats badge */}
              </div>
            </div>
          </div>
        </div>

        {/* Skill Section*/}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-[var(--color-muted-foreground)] mb-6 text-center">
            Technologies i work with :
          </p>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-5 py-4">
                  {" "}
                  <span className="text-xl font-semibold text-[var(--color-muted)] brightness-200 transition-colors hover:text-[var(--color-muted-foreground)] ">
                    {skill}
                  </span>{" "}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* scroll drop down */}

      <div
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800"
      >
        <a className="flex flex-col items-center  gap-2 hover:text-[var(--color-primary)] text-[var(--color-muted-foreground)]">
          <span className="text-xs uppercase tracking-wider">
            Scroll <ChevronDown className="w-6 h-6 animate-bounce" />{" "}
          </span>
        </a>
      </div>
    </section>
  );
}

export default Hero;
