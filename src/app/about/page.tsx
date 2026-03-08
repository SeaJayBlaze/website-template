import { Container } from "@/components/layout/container";

export default function AboutPage() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About Us
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl">
          Tell your story here. Who you are, what you do, and why customers
          should trust you.
        </p>
      </Container>
    </section>
  );
}
