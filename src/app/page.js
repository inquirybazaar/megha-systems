import About from "@/components/home/About";
import CertificatesSection from "@/components/home/CertificatesSection";
import CertificationSection from "@/components/home/CertificationSection";
import ChannelPartners from "@/components/home/ChannelPartners";
import ClientsOrbitSection from "@/components/home/ClientsOrbitSection";
import CubicleHotspots from "@/components/home/CubicleHotspots";
import FAQSection from "@/components/home/FAQSection";
import Hero from "@/components/home/Hero";
import ManufacturingProcess from "@/components/home/ManufacturingProcess";
// import MeghaInteractiveSection from "@/components/home/MeghaInteractiveSection";
import ServicesSection from "@/components/home/MeghaShowcase";
// import ProductMarquee from "@/components/home/ProductMarquee";
import ProductShowcase from "@/components/home/ProductShowcase";
import ProductShowcase2 from "@/components/home/ProductShowcase2";
import ProjectsSection from "@/components/home/ProjectsSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      {/* <ProductMarquee /> */}
      <ProductShowcase2 />
      <About />
      <StatsSection />
      <ServicesSection />
      <ProductShowcase />
      <ChannelPartners />
      <ProjectsSection />
      {/* <MeghaInteractiveSection /> */}
      <CertificationSection />
      <ManufacturingProcess />
      <WhyChooseUs />
      <CertificatesSection />
      <CubicleHotspots />
      <FAQSection />
      <ClientsOrbitSection />
      <TestimonialsSection />
    </>
  );
}
