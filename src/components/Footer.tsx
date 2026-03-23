const Footer = () => {
  return (
    <footer className="border-t border-border">
      <div className="fashion-section py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-serif text-xl font-semibold tracking-tight mb-4">MAISON</p>
            <p className="fashion-body text-muted-foreground">
              Curated fashion for the modern individual. Since 2024.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="fashion-label mb-4">Shop</p>
            <ul className="space-y-3">
              {["New Arrivals", "Women", "Men", "Accessories", "Sale"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="fashion-label mb-4">Company</p>
            <ul className="space-y-3">
              {["About", "Careers", "Sustainability", "Press"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="fashion-label mb-4">Help</p>
            <ul className="space-y-3">
              {["Contact", "Shipping", "Returns", "Size Guide"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-muted-foreground">
            © 2026 MAISON. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Instagram", "Pinterest", "TikTok"].map((social) => (
              <a
                key={social}
                href="#"
                className="font-sans text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wide uppercase"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
