import { useEffect, useRef, useState } from "react";

const NewsletterSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="fashion-section py-24 md:py-32">
      <div className={`max-w-xl mx-auto text-center ${visible ? "reveal-up" : "opacity-0"}`}>
        <div className="fashion-divider mx-auto mb-6" />
        <h2 className="fashion-heading-lg mb-4">Stay in the Edit</h2>
        <p className="fashion-body mx-auto mb-8 text-center">
          Be the first to discover new arrivals, exclusive previews, and editorial stories from MAISON.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 bg-transparent border border-border font-sans text-sm tracking-wide placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
          />
          <button type="submit" className="fashion-btn">
            Subscribe
          </button>
        </form>
        <p className="font-sans text-xs text-muted-foreground mt-4">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default NewsletterSection;
