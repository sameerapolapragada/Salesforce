import { Container } from "@/components/Container";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function NotFound() {
  return (
    <section className="py-28 md:py-36">
      <Container>
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-4 max-w-xl font-serif text-5xl leading-[1.1] text-ink">
          This page is not on the site.
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
          The address may be mistyped, or the page may have moved.
        </p>
        <div className="mt-10">
          <PrimaryButton href="/">Back to home</PrimaryButton>
        </div>
      </Container>
    </section>
  );
}
