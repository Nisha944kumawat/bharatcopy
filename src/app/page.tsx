import Hero from "@/components/Home/Hero";
import WhyChoose from "@/components/Home/WhyChoose";
import Testimonials from "@/components/Home/Testimonials";
import About from "@/components/Home/About";
import Brands from "@/components/Home/Brands";
import Contact from "@/components/Home/Contact";
import FeaturedPlatforms from "@/components/Home/FeaturedPlatforms";
import Product from "@/components/Home/Product";
import Customized from "@/components/Home/Customized";
import Bulk from "@/components/Home/Bulk";
export default function Home() {
  return (
    <main>
      <Hero />
      <Customized />
      <About />
      <Product />
      <Brands />
      <WhyChoose />
      <Bulk />
      <Testimonials />
      <FeaturedPlatforms />
      <Contact />
    </main>
  );
}
