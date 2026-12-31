import BrandMark from './BrandMark';
import { navItems, services } from '../data/content';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night text-white/70">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <a href="#top" className="on-dark flex items-center gap-3 rounded-sm text-white">
            <BrandMark className="h-8 w-8 shrink-0" />
            <span className="text-[15px] font-semibold tracking-[-0.01em]">Meridian Studio</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Digital solutions and web development — clear, reliable sites designed to be lived with
            after launch.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="on-dark rounded-sm transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="on-dark rounded-sm transition-colors hover:text-white">
                Start a project
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
            Services &amp; information
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.title}>
                <a href="#services" className="on-dark rounded-sm transition-colors hover:text-white">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-5 border-t border-white/10 pt-4 text-sm">
            <a href="/privacy.html" className="on-dark rounded-sm transition-colors hover:text-white">
              Privacy
            </a>
            <a href="/terms.html" className="on-dark rounded-sm transition-colors hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Meridian Studio. All rights reserved.</p>
          <a href="#top" className="on-dark rounded-sm transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
