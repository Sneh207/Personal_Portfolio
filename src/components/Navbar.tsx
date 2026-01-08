import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";
import logo from "@/assets/logo.png";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const sectionsRef = useRef<{ id: string; top: number; height: number }[]>([]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const headerOffset = 80;
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = Math.max(elementPosition - headerOffset, 0);

    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  };

  useEffect(() => {
    const updateSections = () => {
      sectionsRef.current = navLinks
        .map((link) => {
          const id = link.href.slice(1);
          const element = document.getElementById(id);
          if (!element) return null;
          return {
            id,
            top: element.offsetTop,
            height: element.offsetHeight,
          };
        })
        .filter((item): item is { id: string; top: number; height: number } => Boolean(item));
    };

    const determineActiveSection = () => {
      const scrollPosition = window.scrollY + 120;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;

      const contactInfo = sectionsRef.current.find((section) => section.id === "contact");
      if (contactInfo) {
        const contactStart = contactInfo.top - 160;
        if (scrollPosition >= contactStart || nearBottom) {
          setActiveSection("contact");
          return;
        }
      }

      let current = sectionsRef.current[0]?.id ?? "home";
      sectionsRef.current.forEach((section) => {
        if (scrollPosition >= section.top - 160) {
          current = section.id;
        }
      });
      setActiveSection(current);
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      determineActiveSection();
    };

    const handleResize = () => {
      updateSections();
      determineActiveSection();
    };

    updateSections();
    determineActiveSection();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    window.addEventListener("load", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", handleResize);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const sectionId = href.slice(1);
    
    // If we're not on the home page, navigate there first
    if (location.pathname !== "/") {
      navigate("/");
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        scrollToSection(sectionId);
      }, 120);
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="flex items-center gap-2 group"
          >
            <img 
              src={logo} 
              alt="Sneh Logo" 
              className="h-24 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant={activeSection === link.href.slice(1) ? "navActive" : "nav"}
                size="sm"
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </Button>
            ))}
          </div>

          {/* Right side */}
          <div className="flex-1 flex justify-end items-center gap-2">
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  variant={activeSection === link.href.slice(1) ? "navActive" : "nav"}
                  size="sm"
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </Button>
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="ml-2"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  variant={activeSection === link.href.slice(1) ? "navActive" : "nav"}
                  className="justify-start"
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
