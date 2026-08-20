import AboutSection from "../Components/AboutSection";
import SkillSection from "../Components/SkillSection";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-[#05070e] text-slate-100 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 font-mono mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Landing Page</span>
        </Link>
      </div>
      <AboutSection />
      <SkillSection />
      <Footer />
    </div>
  );
};

export default About;