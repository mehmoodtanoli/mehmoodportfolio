import { useState, type FormEvent } from "react";
import Section from "./Section";
import { Button } from "./ui/button";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://httpbin.org/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Send me a quick note."
      description="Have a project in mind or want to collaborate? Drop a message and I will reply soon."
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="h-11 w-full rounded-xl border border-border/70 bg-background px-4 text-sm outline-none transition focus:border-primary"
              placeholder="Jordan Lee"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11 w-full rounded-xl border border-border/70 bg-background px-4 text-sm outline-none transition focus:border-primary"
              placeholder="you@company.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="min-h-[160px] w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm outline-none transition focus:border-primary"
              placeholder="Tell me about your project or idea."
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send message"}
            </Button>
            {status === "sent" ? (
              <span className="text-sm text-muted-foreground">
                Thanks! I will reply soon.
              </span>
            ) : null}
            {status === "error" ? (
              <span className="text-sm text-destructive">
                Something went wrong. Try again.
              </span>
            ) : null}
          </div>
        </form>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border/70 bg-muted/30 p-6">
            <p className="text-sm text-muted-foreground">
              Based in Abbottabad, Pakistan
            </p>
            <p className="mt-2 text-lg font-heading font-semibold">
              mehmoodtanoli1001@gmail.com
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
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
                  className="text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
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
