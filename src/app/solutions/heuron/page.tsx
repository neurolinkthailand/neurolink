import type { Metadata } from "next";
import HeuronHero from "@/sections/heuron/HeuronHero";
import BrainHealth from "@/sections/heuron/BrainHealth";

export const metadata: Metadata = {
  title: "HEURON AgingCare",
};

export default function HeuronPage() {
  return (
    <main>
      <HeuronHero />
      <BrainHealth />
    </main>
  );
}
