import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      <span id="top" />
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyUs />
      </main>
    </>
  );
}
