import { Container } from "@/components/layout/container";

export default function ServicesPage() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Services
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl">
          Describe your services here. What you offer and how it helps your
          customers.
        </p>
      </Container>
    </section>
  );
}
