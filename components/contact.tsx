import { ContactForm } from "@/components/contact-form";
import { Section } from "@/components/section";

export function Contact() {
  return (
    <Section id="contact" title="Contact Me">
      <p className="mx-auto max-w-2xl leading-loose">
        Have a job, a project or a question? Send me a message and I&apos;ll get back to you by email.
      </p>
      <ContactForm />
    </Section>
  );
}
