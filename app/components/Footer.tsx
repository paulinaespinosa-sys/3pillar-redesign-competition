import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-foreground">3Pillar Global</h3>
            <p className="mt-2 text-sm text-muted">
              Building digital products that drive measurable business outcomes.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Explore
            </h4>
            <nav aria-label="Footer navigation" className="mt-3 flex flex-col gap-2">
              <Link href="/" className="text-sm text-foreground hover:text-accent transition-colors">
                Home
              </Link>
              <Link href="/work/trex" className="text-sm text-foreground hover:text-accent transition-colors">
                Trex Case Study
              </Link>
              <Link href="/prospect" className="text-sm text-foreground hover:text-accent transition-colors">
                Prospect Engine
              </Link>
            </nav>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Product Mindset
            </h4>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-foreground">
              <li>Minimize Time to Value</li>
              <li>Solve for Need</li>
              <li>Excel at Change</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center gap-4 border-t border-border pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} 3Pillar Global. Competition Entry.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-medium text-accent">
              Built with AI-native design principles
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
