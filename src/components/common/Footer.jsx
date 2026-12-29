const links = [
  { label: "GitHub", href: "https://github.com/shrihariprasath-dev" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shrihariprasath-basuvaiyan-5792131b6/" },
  { label: "WhatsApp", href: "https://wa.me/919790411700" },
  { label: "Email", href: "mailto:shrihariprasath.bs@gmail.com" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <p className="font-display text-xl font-extrabold text-white">Shrihariprasath Basuvaiyan</p>
          <p className="mt-2 text-sm text-navy-200">
            Embedded Software Engineer · AUTOSAR · CI/CD · EPS · SDVs · EV Design · Industrial Electronics
          </p>
        </div>
        <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-navy-100 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/5">
        <p className="max-w-7xl mx-auto px-6 md:px-10 py-5 text-xs text-navy-300">
          © {currentYear} Shrihariprasath Basuvaiyan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
