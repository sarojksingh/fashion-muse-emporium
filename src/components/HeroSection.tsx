import heroImage from "@/assets/hero-fashion.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end pb-16 md:pb-24">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Fashion editorial - model in tailored black coat"
          className="w-full h-full object-cover img-reveal"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative fashion-section w-full">
        <p className="fashion-label text-white/70 mb-4 reveal-up">Spring / Summer 2026</p>
        <h1 className="fashion-heading-xl text-white mb-6 reveal-up reveal-up-delay-1">
          The New<br />Silhouette
        </h1>
        <p className="fashion-body text-white/80 mb-8 reveal-up reveal-up-delay-2">
          Discover the collection that redefines modern elegance through<br className="hidden md:block" />
          precision tailoring and bold minimalism.
        </p>
        <a href="#collection" className="fashion-btn reveal-up reveal-up-delay-3">
          Explore Collection
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
