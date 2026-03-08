import { Container } from "@/components/layout/container";

export function ContactForm() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground text-center">
            Contact Us
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-center">
            Contact form placeholder. Wire up your form handler here.
          </p>
        </div>
      </Container>
    </section>
  );
}
