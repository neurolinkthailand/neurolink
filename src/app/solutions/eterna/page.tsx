import EternaFAQ from "@/sections/eterna/EternaFAQ";
import EternaHero from "@/sections/eterna/EternaHero";
import EternaICap from "@/sections/eterna/EternaICap";
import EternaIngredients from "@/sections/eterna/EternaIngredients";
import EternaPurchase from "@/sections/eterna/EternaPurchase";
import EternaStory from "@/sections/eterna/EternaStory";
import EternaTestimonials from "@/sections/eterna/EternaTestimonials";

export default function EternaPage() {
  return (
    <main>
      <EternaHero />
      <EternaStory />
      <EternaIngredients />
      <EternaICap />
      <EternaTestimonials />
      <EternaPurchase />
      <EternaFAQ />
    </main>
  );
}
