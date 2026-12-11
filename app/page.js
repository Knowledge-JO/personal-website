import {
  ContactSection,
  Hero,
  HowIWork,
  Pricing,
  ToolMarquee,
  WorkStack,
} from "@/components/sections";

/**
 * The home page, in the order of the design plan: hero, tool marquee,
 * selected work (pinned stack), how I work (dark section), pricing, contact.
 * Each section owns its markup, styles and section-specific motion.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ToolMarquee />
      <WorkStack />
      <HowIWork />
      <Pricing />
      <ContactSection />
    </>
  );
}
