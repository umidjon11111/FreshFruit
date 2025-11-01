import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { Bestsellers } from "@/components/Bestsellers";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <Categories />
      <Bestsellers />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </main>
  );
};

export default Index;
