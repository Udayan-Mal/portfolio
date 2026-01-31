// src/components/Skills/Skills.jsx
import { lazy, Suspense } from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";
import { useTheme } from "../../context/ThemeContext";

// Lazy load 3D component
const SkillsBackground3D = lazy(() => 
  import('../3D/SectionBackgrounds').then(module => ({ default: module.SkillsBackground3D }))
);

const Skills = () => {
  const { isDark } = useTheme();
  
  return (
    <section
      id="skills"
      className={`relative py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans clip-path-custom overflow-hidden ${isDark ? 'bg-skills-gradient' : 'bg-skills-gradient-light'}`}
    >
      {/* 3D Background */}
      <Suspense fallback={null}>
        <SkillsBackground3D />
      </Suspense>
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className={`text-3xl sm:text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>SKILLS</h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
        <p className={`mt-4 text-lg font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        A collection of my technical skills and expertise honed through various projects and experiences
        </p>
      </div>

      {/* Skill Categories */}
      <div className="flex flex-wrap gap-1 lg:gap-5 py-10 justify-between">
        {SkillsInfo.map((category) => (
          <div
            key={category.title}
            className={`backdrop-blur-md px-6 sm:px-10 py-8 sm:py-6 mb-10 w-full sm:w-[48%] rounded-2xl border transition-colors duration-300 ${
              isDark 
                ? 'bg-gray-900 border-white/20 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]' 
                : 'bg-white/80 border-gray-200 shadow-lg'
            }`}
          >
            <h3 className={`text-2xl sm:text-3xl font-semibold mb-4 text-center ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
              {category.title}
            </h3>

            {/* Skill Items - 3 per row on larger screens */}
            <Tilt
              tiltMaxAngleX={20}
              tiltMaxAngleY={20}
              perspective={1000}
              scale={1.05}
              transitionSpeed={1000}
              gyroscope={true}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`flex items-center justify-center space-x-2 bg-transparent border-2 rounded-3xl py-2 px-2 sm:py-2 sm:px-2 text-center transition-colors duration-300 ${
                      isDark ? 'border-gray-700' : 'border-gray-300'
                    }`}
                  >
                    {skill.logo ? (
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        className="w-6 h-6 sm:w-8 sm:h-8"
                      />
                    ) : (
                      <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded flex items-center justify-center text-[10px] sm:text-[11px] ${
                        isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-200 text-gray-600'
                      }`}>
                        UI
                      </div>
                    )}
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </Tilt>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
