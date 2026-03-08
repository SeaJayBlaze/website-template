import { Container } from "@/components/layout/container";

export default function Home() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Welcome to [Business Name]
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
            Your tagline or value proposition goes here. Replace this placeholder
            text with compelling copy that speaks to your target audience.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="/contact"
              className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90"
            >
              Get Started
            </a>
            <a
              href="/about"
              className="text-sm font-semibold leading-6 text-foreground"
            >
              Learn more &rarr;
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
