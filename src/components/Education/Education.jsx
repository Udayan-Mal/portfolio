import { education } from "../../constants"; // Import the education data
import { useTheme } from "../../context/ThemeContext";

const Education = () => {
  const { isDark } = useTheme();
  
  return (
    <section
      id="education"
      className={`py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans clip-path-custom-3 ${isDark ? 'bg-skills-gradient' : 'bg-skills-gradient-light'}`}
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className={`mt-4 text-lg font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        My educational path has been one of growth and learning. Here are specifics about my educational background.
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className={`absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 h-full ${isDark ? 'bg-white/30' : 'bg-gray-300'}`}></div>

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
            }`}
          >
            {/* Timeline Circle */}
            <div className={`absolute sm:left-1/2 left-0 transform -translate-x-1/2 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10 ${isDark ? 'bg-gray-400' : 'bg-white'}`}>
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover rounded-full"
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
                {/* School Logo/Image */}
                <div className="w-24 h-16 bg-white rounded-md overflow-hidden">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Degree, School Name, and Date */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className={`text-xl sm:text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {edu.degree}
                    </h3>
                    <h4 className={`text-md sm:text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      {edu.school}
                    </h4>
                  </div>
                  {/* Date at the bottom */}
                  <p className="text-sm text-gray-500 mt-2">{edu.date}</p>
                </div>
              </div>

              <p className={`mt-4 font-bold ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>Grade: {edu.grade}</p>
              <p className={`mt-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
