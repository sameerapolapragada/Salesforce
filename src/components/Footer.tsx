import { cacheLife } from "next/cache";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SubscribeButton } from "@/components/subscription/SubscribeButton";
import { navigation, siteConfig } from "@/data/site";
import { getEmailContactLink, getLinkedInContactLink } from "@/lib/contact-links";

async function getCurrentYear() {
  "use cache";
  cacheLife("weeks");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  const email = getEmailContactLink();
  const linkedIn = getLinkedInContactLink();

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

          {email || linkedIn ? (
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                Contact
              </p>
              <ul className="mt-4 space-y-2.5">
                {linkedIn ? (
                  <li>
                    <a
                      href={linkedIn.href}
                      className="text-sm text-ink transition-colors duration-200 hover:text-accent"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {linkedIn.label}
                    </a>
                  </li>
                ) : null}
                {email ? (
                  <li>
                    <a
                      href={email.href}
                      className="text-sm text-ink transition-colors duration-200 hover:text-accent"
                    >
                      {email.label}
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          ) : null}
        </div>

        <p className="mt-14 border-t border-line pt-6 text-sm text-muted">
          © {year} {siteConfig.name}
        </p>
      </Container>
    </footer>
  );
}
