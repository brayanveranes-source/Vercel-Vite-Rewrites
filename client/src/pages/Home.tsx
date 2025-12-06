import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Resources from "@/components/Resources";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useState } from "react";

export default function Home() {
  const [selectedInterest, setSelectedInterest] = useState<string>("");

  const handleEnroll = (interest: string) => {
    setSelectedInterest(interest);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Features onEnroll={handleEnroll} />
        <Resources />
        <Testimonials />
        <FAQ />
        <Contact defaultInterest={selectedInterest} />
      </main>
      <Footer />
    </div>
  );
}
