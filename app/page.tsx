import { Hero } from "./sections/Hero";
import { ExecutiveSummary } from "./sections/ExecutiveSummary";
import { Guarantee } from "./sections/Guarantee";
import { CommandConsole } from "./sections/CommandConsole";
import { Credibility } from "./sections/Credibility";
import { Membership } from "./sections/Membership";
import { Footer } from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExecutiveSummary />
      <Guarantee />
      <CommandConsole />
      <Credibility />
      <Membership />
      <Footer />
    </>
  );
}
