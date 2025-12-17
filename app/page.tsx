import { Hero } from "./components/Hero";
import { SmoothReveal } from "./components/SmoothReveal";
import { BudgetSection } from "./components/BudgetSection";
import { PhotoGallery } from "./components/PhotoGallery";
import { ServicesCTA } from "./components/ServicesCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <SmoothReveal>
      <BudgetSection />
      </SmoothReveal>

      <SmoothReveal>
      <PhotoGallery />
      </SmoothReveal>

      <SmoothReveal>
      <ServicesCTA/>
      </SmoothReveal>

    </main>
  );
}
