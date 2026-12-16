import { cacheLife } from "next/cache";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SubscribeButton } from "@/components/subscription/SubscribeButton";
import { navigation, siteConfig } from "@/data/site";

async function getCurrentYear() {
  "use cache";
  cacheLife("weeks");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  const placeholderNote =
    siteConfig.placeholders.email || siteConfig.placeholders.linkedIn
      ? "Email and LinkedIn are placeholders. Update them in the site configuration before publishing."
      : null;

  return (
    <footer className="border-t border-line bg-canvas">
      <Container className="py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="font-serif text-2xl text-ink">{siteConfig.name}</p>
            <p className="mt-2 text-sm text-muted">{siteConfig.role}</p>
          </div>

          <nav aria-label="Footer">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink transition-colors duration-200 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <SubscribeButton label="Subscribe" sourcePage="/blog" />
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={siteConfig.linkedInUrl}
                  className="text-sm text-ink transition-colors duration-200 hover:text-accent"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {siteConfig.linkedInLabel}
                  {siteConfig.placeholders.linkedIn ? (
                    <span className="sr-only"> (placeholder profile)</span>
                  ) : null}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-ink transition-colors duration-200 hover:text-accent"
                >
                  {siteConfig.email}
                  {siteConfig.placeholders.email ? (
                    <span className="sr-only"> (placeholder email address)</span>
                  ) : null}
                </a>
              </li>
            </ul>
            {placeholderNote ? (
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">
                {placeholderNote}
              </p>
            ) : null}
          </div>
        </div>

        <p className="mt-14 border-t border-line pt-6 text-sm text-muted">
          © {year} {siteConfig.name}
        </p>
      </Container>
    </footer>
  );
}
