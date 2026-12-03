import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { ClientMarquee } from "@/components/sections/ClientMarquee";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Testimonial } from "@/components/sections/Testimonial";
import { SITE_URL, STUDIO_NAME } from "@/lib/constants";
import { siteContent } from "@/data/site";

export const metadata: Metadata = {
  title: `${STUDIO_NAME} — The Story Issue | Delhi Creative Studio`,
  description: siteContent.description,
  alternates: {
    canonical: SITE_URL,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientMarquee />
      <About />
      <Services />
      <FeaturedWork />
      <Process />
      <Stats />
      <Testimonial />
      <ContactCTA />
    </>
  );
}
