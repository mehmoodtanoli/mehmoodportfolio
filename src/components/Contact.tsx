import type { FormEvent } from "react";
import Section from "./Section";
import { Button } from "./ui/button";

const Contact = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${formData.get("name") || "visitor"}`);
    const body = encodeURIComponent(
      `Name: ${formData.get("name") || ""}\nEmail: ${formData.get("email") || ""}\n\n${formData.get("message") || ""}`,
    );

    if (typeof window !== "undefined") {
      window.location.href = `mailto:mehmoodtanoli1001@gmail.com?subject=${subject}&body=${body}`;
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="04 / CONTACT"
      title="Let’s build something useful."
      description="Available for freelance projects and entry-level opportunities."
    >
      <div className="contact-grid">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              className="form-control"
              placeholder="Jordan Lee"
            />
          </div>
          <div className="form-field">
            <label htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              name="email"
              className="form-control"
              placeholder="you@company.com"
            />
          </div>
          <div className="form-field">
            <label htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              required
              name="message"
              className="form-control form-message"
              placeholder="Tell me about your project or idea."
            />
          </div>
          <div className="form-submit">
            <Button className="button button-primary" type="submit">
              Open email app <span aria-hidden="true">↗</span>
            </Button>
            <span className="form-status" role="status">
              Your message will open in your email app so you can send it directly.
            </span>
          </div>
        </form>

        <div className="contact-details">
          <div className="contact-card">
            <p className="contact-label">
              Based in Abbottabad, Pakistan
            </p>
            <a className="contact-email" href="mailto:mehmoodtanoli1001@gmail.com">
              mehmoodtanoli1001@gmail.com
            </a>
          </div>
          <div className="social-links">
            <p className="eyebrow">
              Social
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/in/mehmood-ejaz-3a730128b" },
                { label: "GitHub", href: "https://github.com/mehmoodtanoli" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
