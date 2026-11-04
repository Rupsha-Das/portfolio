import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Manifesto } from "@/components/sections/Manifesto";
import { InfoStrip } from "@/components/sections/InfoStrip";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Journey } from "@/components/sections/Journey";
import { BeyondCode } from "@/components/sections/BeyondCode";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Manifesto />
      <InfoStrip />
      <SelectedWork />
      <Journey />
      <BeyondCode />
      <Contact />
    </>
  );
}
