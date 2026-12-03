import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { siteContent } from "@/data/site";
import { workCtaContent } from "@/data/work";

export function WorkCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="work-contact-heading"
      className="bg-gradient-to-b from-coral-accessible to-primary text-surface py-16 md:py-30"
    >
      <Container className="flex flex-col gap-8 md:gap-16">
        <Reveal>
          <h2
            id="work-contact-heading"
            className="font-cover text-cover-xl text-surface text-balance"
          >
            {workCtaContent.headlinePrefix}{" "}
            <span className="italic text-coral-on-navy">{workCtaContent.headlineAccent}</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-9">
            <ContactForm variant="work" successMessage={workCtaContent.successMessage} />
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2 md:gap-4 border-t lg:border-t-0 lg:border-l border-surface/30 pt-6 lg:pt-0 lg:pl-6">
            <span className="font-mono text-mono-sm text-on-navy-muted">{siteContent.address}</span>
            <div className="flex flex-wrap items-center gap-4">
              {siteContent.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-mono-sm uppercase text-surface hover:text-coral-on-navy underline underline-offset-4 py-1"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
