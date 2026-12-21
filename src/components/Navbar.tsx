import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      className={cn(
        "site-nav",
        isScrolled && "site-nav-scrolled",
      )}
    >
      <div className="nav-inner">
        <a href="#home" className="brand-mark">ME<span>.</span></a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setIsOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-mobile">
          <button
            className="menu-toggle"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn("mobile-nav-panel", isOpen && "mobile-nav-open")}
      >
        <div className="mobile-nav-links">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setIsOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
