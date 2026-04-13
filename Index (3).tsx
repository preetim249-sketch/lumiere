import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CollectionsSection from "@/components/CollectionsSection";
import BestsellersSection from "@/components/BestsellersSection";
import NewArrivalsSection from "@/components/NewArrivalsSection";
import BrandStorySection from "@/components/BrandStorySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import InstagramSection from "@/components/InstagramSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CollectionsSection />
      <BestsellersSection />
      <NewArrivalsSection />
      <BrandStorySection />
      <TestimonialsSection />
      <InstagramSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
};

export default Index;
