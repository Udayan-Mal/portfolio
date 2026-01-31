import { experiences } from "../../constants"; // Import your data
import { useTheme } from "../../context/ThemeContext";

const Experience = () => {
  const { isDark } = useTheme();
  
  return (
    <section
      id="experience"
      className={`py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans clip-path-custom-2 ${isDark ? 'bg-skills-gradient' : 'bg-skills-gradient-light'}`}
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className={`mt-4 text-lg font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className={`absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 h-full ${isDark ? 'bg-white/30' : 'bg-gray-300'}`}></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
            }`}
          >
            {/* Timeline Circle */}
            <div className={`absolute sm:left-1/2 left-0 transform -translate-x-1/2 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10 ${isDark ? 'bg-gray-400' : 'bg-white'}`}>
              <img
                src={experience.img}
                alt={experience.company}
                className="w-full h-full object-contain rounded-full p-1"
              />
            </div>

            {/* Content Section */}
            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl border backdrop-blur-md transition-all duration-300 hover:scale-105 ${
                isDark 
                  ? 'border-white/20 bg-gray-900 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]' 
                  : 'border-gray-200 bg-white/90 shadow-lg'
              } ${index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"} sm:ml-44 sm:mr-44 ml-8`}
            >
              {/* Flex container for image and text */}
              <div className="flex items-center space-x-6">
                {/* Company Logo/Image */}
                <div className="w-16 h-16 bg-white rounded-md overflow-hidden p-1">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Role, Company Name, and Date */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className={`text-xl sm:text-2xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {experience.role}
                    </h3>
                    <h4 className={`text-md sm:text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      {experience.company}
                    </h4>
                  </div>
                  {/* Date at the bottom */}
                  <p className={`text-sm mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{experience.date}</p>
                </div>
              </div>

              <p className={`mt-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{experience.desc}</p>
              <div className="mt-4">
                <h5 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Skills:</h5>
                <ul className="flex flex-wrap mt-2">
                  {experience.skills.map((skill, idx) => (
                    <li
                      key={idx}
                      className={`px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 ${
                        isDark 
                          ? 'bg-[#8245ec] text-gray-300 border border-gray-400' 
                          : 'bg-purple-100 text-purple-700 border border-purple-200'
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
