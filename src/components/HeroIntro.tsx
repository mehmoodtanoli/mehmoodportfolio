import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface HeroIntroProps {
  onComplete: () => void;
}

const HeroIntro = ({ onComplete }: HeroIntroProps) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const lines = [
    "Mehmood's Portfolio",
    "Full-Stack Developer",
    "Designer",
    "Problem Solver",
  ];

  useEffect(() => {
    if (currentLine < lines.length) {
      const timer = setTimeout(() => {
        setCurrentLine((prev) => prev + 1);
      }, 1200);
      return () => clearTimeout(timer);
    } else {
      const completeTimer = setTimeout(() => {
        setIsComplete(true);
        setTimeout(onComplete, 900);
      }, 1300);
      return () => clearTimeout(completeTimer);
    }
  }, [currentLine, lines.length, onComplete]);

  return (
    <div
      id="home"
      className={cn(
        "min-h-screen flex items-center justify-center relative overflow-hidden transition-opacity duration-1000",
        isComplete ? "opacity-0 pointer-events-none" : "opacity-100",
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-accent/15" />
      <div className="absolute -left-10 top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center md:text-left">
        <div className="space-y-4 md:space-y-6">
          {lines.map((line, index) => (
            <div
              key={index}
              className={cn(
                "transition-all duration-700",
                index === 0 &&
                  "text-sm uppercase tracking-[0.3em] text-muted-foreground",
                index > 0 &&
                  "text-4xl md:text-6xl lg:text-7xl font-heading font-semibold",
                currentLine > index
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8",
              )}
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroIntro;
