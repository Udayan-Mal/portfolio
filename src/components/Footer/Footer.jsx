import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

const Footer = () => {
  const { isDark } = useTheme();
  
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className={`py-8 px-[12vw] md:px-[7vw] lg:px-[20vw] ${isDark ? 'text-white' : 'text-gray-900'}`}>
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-xl font-semibold text-purple-500">Udayan Mal</h2>

        {/* Navigation Links - Responsive */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className={`hover:text-purple-500 text-sm sm:text-base my-1 transition-colors ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons - Responsive */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            { icon: <FaFacebook />, link: "https://www.facebook.com/udayan.mal.31" },
            { icon: <FaTwitter />, link: "#" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/udayan-mal-abb377259/" },
            { icon: <FaInstagram />, link: "https://www.instagram.com/udayan_mal/?hl=en" },
            { icon: <FaYoutube />, link: "#" },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xl hover:text-purple-500 transition-all transform hover:scale-110 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className={`text-sm mt-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          © 2025 Udayan Mal. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
