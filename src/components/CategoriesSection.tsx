import { useEffect, useRef, useState } from "react";
import categoryWomen from "@/assets/category-women.jpg";
import categoryMen from "@/assets/category-men.jpg";
import categoryAccessories from "@/assets/category-accessories.jpg";

const categories = [
  { name: "Women", image: categoryWomen, count: "248 pieces" },
  { name: "Men", image: categoryMen, count: "186 pieces" },
  { name: "Accessories", image: categoryAccessories, count: "134 pieces" },
];

const CategoriesSection = () => {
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
    <section id="women" ref={ref} className="fashion-section py-24 md:py-32">
      <div className="flex items-center gap-4 mb-12">
        <div className="fashion-divider" />
        <p className="fashion-label">Shop by Category</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {categories.map((cat, i) => (
          <a
            key={cat.name}
            href={`#${cat.name.toLowerCase()}`}
            className={`group relative overflow-hidden aspect-[3/4] cursor-pointer ${
              visible ? `reveal-up reveal-up-delay-${i + 1}` : "opacity-0"
            }`}
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 p-6 md:p-8">
              <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-1">{cat.name}</h3>
              <p className="font-sans text-xs text-white/60 tracking-wider uppercase">{cat.count}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;
