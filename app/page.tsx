import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";
import { Doctors } from "@/components/Doctors";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { BookingForm } from "@/components/BookingForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <span id="top" />
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyUs />
        <Doctors />
        <Testimonials />
        <Faq />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
