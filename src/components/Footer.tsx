const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
          <div>
            <p className="footer-name">Mehmood Ejaz</p>
            <p className="footer-copy">
              © {currentYear} Mehmood Ejaz.
            </p>
          </div>

          <div className="footer-links">
            <a
              href="https://github.com/mehmoodtanoli"
              className="social-link"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mehmood-ejaz-3a730128b"
              className="social-link"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
