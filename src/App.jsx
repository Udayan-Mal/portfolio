import { lazy, Suspense } from 'react';
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from './components/BlurBlob';
import { ThemeProvider, useTheme } from './context/ThemeContext';

// Lazy load 3D components for better performance
const HeroScene = lazy(() => import('./components/3D/HeroScene'));
const AnimatedBackground = lazy(() => import('./components/3D/AnimatedBackground'));

const AppContent = () => {
  const { isDark } = useTheme();
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#050414]' : 'bg-[#f8fafc]'}`}>
      {/* 3D Animated Background */}
      <Suspense fallback={null}>
        <AnimatedBackground />
      </Suspense>
      
      <BlurBlob position={{ top: '35%', left: '20%' }} size={{ width: '30%', height: '40%' }} />

      <div 
        className={`absolute inset-0 bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] transition-opacity duration-300`}
        style={{
          backgroundImage: isDark 
            ? 'linear-gradient(to right, #4f4f4f2e 1px, transparent 1px), linear-gradient(to bottom, #4f4f4f2e 1px, transparent 1px)'
            : 'linear-gradient(to right, #e2e8f020 1px, transparent 1px), linear-gradient(to bottom, #e2e8f020 1px, transparent 1px)'
        }}
      />
      
      <div className="relative pt-20">
        <Navbar />
        
        {/* Hero Section with 3D Scene */}
        <div className="relative">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
          <About />
        </div>
        
        <Skills />
        <Experience />
        <Work />
        <Education />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
