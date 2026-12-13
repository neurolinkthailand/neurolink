import EternaFAQ from "@/sections/eterna/EternaFAQ";
import EternaHero from "@/sections/eterna/EternaHero";
import EternaIngredients from "@/sections/eterna/EternaIngredients";
import EternaStory from "@/sections/eterna/EternaStory";
import EternaTestimonials from "@/sections/eterna/EternaTestimonials";

export default function EternaPage() {
  return (
    <main>
      <EternaHero />
      <EternaStory />
      <EternaIngredients />
      <EternaTestimonials />
      <EternaFAQ />
    </main>
  );
}
