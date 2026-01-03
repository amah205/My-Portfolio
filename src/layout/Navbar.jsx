import React, { useEffect, useState } from "react";
import Button from "../components/Button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
];

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // if (window.scrollY > 50 ){
      //   setIsScrolled(true)
      // }else{
      //   setIsScrolled(false)
      // }

      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 transition-all z-50 duration-200 ${
        isScrolled ? "glass-strong py-3" : "bg-transparent py-5 "
      } `}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold tracking-tight hover:text-[var(--color-primary)]"
        >
          PossiBle<span className="text-[var(--color-primary)]">.</span>
        </a>
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                className=" px-4 py-2 hover:bg-[var(--color-surface)] text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] rounded-full"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        {/* CTA Button */}
        <div className="hidden md:block">
          <a href="#contact">
            <Button size="sm">Contact Me</Button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 text-[var(--color-foreground)] cursor-pointer"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in ">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                onClick={() => setIsMobileMenuOpen(false)}
                className=" text-lg text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] py-2"
              >
                {link.label}
              </a>
            ))}

            <a href="#contact">
              <Button onClick={() => setIsMobileMenuOpen(false)} size="sm">
                Contact Me
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
