import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          404
        </p>
        <h1 className="text-4xl md:text-5xl font-heading font-semibold">
          Page not found
        </h1>
        <p className="text-muted-foreground">
          The page you are looking for does not exist.
        </p>
        <Button onClick={() => (window.location.href = "/")}>
          Return to Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
