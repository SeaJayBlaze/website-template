import { Container } from "@/components/layout/container";

export default function ContactPage() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl">
          Get in touch. Replace this with a contact form or your business
          contact details.
        </p>
      </Container>
    </section>
  );
}
