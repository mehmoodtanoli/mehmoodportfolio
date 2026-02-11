const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 py-12">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-lg font-heading font-semibold">Mehmood</p>
            <p className="text-sm text-muted-foreground">
              (c) {currentYear} Mehmood. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <a
              href="https://github.com/mehmoodtanoli"
              className="transition-colors hover:text-foreground"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mehmood-ejaz-3a730128b"
              className="transition-colors hover:text-foreground"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
