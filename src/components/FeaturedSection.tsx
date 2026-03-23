import { useEffect, useRef, useState } from "react";
import featured1 from "@/assets/featured-1.jpg";
import featured2 from "@/assets/featured-2.jpg";

const FeaturedSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="collection" ref={ref} className="py-24 md:py-32 bg-card">
      <div className="fashion-section">
        <div className="flex items-center gap-4 mb-4">
          <div className="fashion-divider" />
          <p className="fashion-label">Featured</p>
        </div>
        <h2 className={`fashion-heading-lg mb-16 ${visible ? "reveal-up" : "opacity-0"}`}>
          Curated for You
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Editorial left */}
          <div className={`${visible ? "reveal-up reveal-up-delay-1" : "opacity-0"}`}>
            <div className="overflow-hidden aspect-[4/5] mb-6 group">
              <img
                src={featured1}
                alt="Summer collection - flowing cream silk dress"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <p className="fashion-label mb-2">Ethereal Whites</p>
            <h3 className="fashion-heading-md mb-3">Summer Solstice Collection</h3>
            <p className="fashion-body mb-4">
              Luminous fabrics and weightless silhouettes that move with intention.
              Crafted from organic silk and linen blends.
            </p>
            <a href="#" className="fashion-link">Shop Now →</a>
          </div>

          {/* Editorial right */}
          <div className={`${visible ? "reveal-up reveal-up-delay-2" : "opacity-0"}`}>
            <div className="overflow-hidden aspect-[4/5] mb-6 group">
              <img
                src={featured2}
                alt="Street style - oversized jacket look"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <p className="fashion-label mb-2">Urban Edge</p>
            <h3 className="fashion-heading-md mb-3">Streetwear Essentials</h3>
            <p className="fashion-body mb-4">
              Where utility meets refinement. Oversized proportions and
              architectural details for the modern wardrobe.
            </p>
            <a href="#" className="fashion-link">Shop Now →</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
