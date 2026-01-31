import { useState, useEffect, useCallback } from "react";
import { projects } from "../../constants";
import { useTheme } from "../../context/ThemeContext";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const { isDark } = useTheme();

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  // Handle Escape key to close modal and lock body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleCloseModal();
    };

    if (selectedProject) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedProject, handleCloseModal]);

  return (
    <section
      id="work"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className={`mt-4 text-lg font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className={`border backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300 ${
              isDark 
                ? 'border-white/20 bg-gray-900 hover:shadow-purple-500/50' 
                : 'border-gray-200 bg-white hover:shadow-purple-500/30'
            }`}
          >
            <div className="p-4">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
            <div className="p-6">
              <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {project.title}
              </h3>
              <p className={`mb-4 pt-4 line-clamp-3 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                {project.description}
              </p>
              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className={`inline-block text-xs font-semibold rounded-full px-2 py-1 mr-2 mb-2 ${
                      isDark 
                        ? 'bg-[#251f38] text-purple-500' 
                        : 'bg-purple-100 text-purple-700'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <div 
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${isDark ? 'bg-black/90' : 'bg-black/70'}`}
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div 
            className={`rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative max-h-[90vh] overflow-y-auto ${
              isDark ? 'bg-gray-900' : 'bg-white'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end p-4">
              <button
                onClick={handleCloseModal}
                className={`text-3xl font-bold hover:text-purple-500 transition-colors ${isDark ? 'text-white' : 'text-gray-700'}`}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col">
              <div className={`w-full flex justify-center px-4 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="lg:w-full w-[95%] object-contain rounded-xl shadow-2xl"
                />
              </div>
              <div className="lg:p-8 p-6">
                <h3 id="modal-title" className={`lg:text-3xl font-bold mb-4 text-md ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {selectedProject.title}
                </h3>
                <p className={`mb-6 lg:text-base text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className={`text-xs font-semibold rounded-full px-2 py-1 ${
                        isDark 
                          ? 'bg-[#251f38] text-purple-500' 
                          : 'bg-purple-100 text-purple-700'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-1/2 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center transition-colors ${
                      isDark 
                        ? 'bg-gray-800 hover:bg-purple-800 text-gray-400' 
                        : 'bg-gray-200 hover:bg-purple-200 text-gray-700'
                    }`}
                  >
                    View Code
                  </a>
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-purple-600 hover:bg-purple-800 text-white lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
