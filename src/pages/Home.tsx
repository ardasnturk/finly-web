import { AddShowcase } from "./home/AddShowcase";
import { Automation } from "./home/Automation";
import { Control } from "./home/Control";
import { Hero } from "./home/Hero";
import { CallToAction, Faq, More, Pro, Privacy, Watch } from "./home/Rest";
import { Stats } from "./home/Stats";

export function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AddShowcase />
      <Automation />
      <Control />
      <Watch />
      <More />
      <Privacy />
      <Pro />
      <Faq />
      <CallToAction />
    </>
  );
}
