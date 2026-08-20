import HeroSection from "../Components/HeroSection";
import AboutSection from "../Components/AboutSection";
import SkillSection from "../Components/SkillSection";
import ServicesSection from "../Components/ServicesSection";
import ProjectsSection from "../Components/ProjectsSection";
import TestimonialsSection from "../Components/TestimonialsSection";
import ContactSection from "../Components/ContactSection";
import Footer from "../Components/Footer";

const Home = () => {
  return (
    <main className="min-h-screen bg-[#05070e] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. About Section */}
      <AboutSection />

      {/* 3. Skills Section */}
      <SkillSection />

      {/* 4. Services Section */}
      <ServicesSection />

      {/* 5. Projects Section */}
      <ProjectsSection />

      {/* 6. Testimonials Section */}
      <TestimonialsSection />

      {/* 7. Contact Section */}
      <ContactSection />

      {/* 8. Footer */}
      <Footer />
    </main>
  );
};

export default Home;
