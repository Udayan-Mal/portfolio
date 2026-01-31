import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const { isDark } = useTheme();

  // Detect scroll and change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll function
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
        isScrolled 
          ? isDark 
            ? "bg-[#050414]/80 backdrop-blur-md shadow-md" 
            : "bg-white/80 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className={`py-5 flex justify-between items-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
        {/* Logo */}
        <div className="text-lg font-semibold cursor-pointer">
          <span className="text-[#8245ec]">&lt;</span>
          <span className={isDark ? 'text-white' : 'text-gray-900'}>Udayan</span>
          <span className="text-[#8245ec]">/</span>
          <span className={isDark ? 'text-white' : 'text-gray-900'}>Mal</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Desktop Menu */}
        <ul className={`hidden md:flex space-x-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          {menuItems.map((item) => (
            <li
              key={item.id}
              className={`cursor-pointer hover:text-[#8245ec] transition-colors ${
                activeSection === item.id ? "text-[#8245ec]" : ""
              }`}
            >
              <button onClick={() => handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Icons & Theme Toggle */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="https://github.com/udayan-mal"
            target="_blank"
            rel="noopener noreferrer"
            className={`${isDark ? 'text-gray-300 hover:text-[#8245ec]' : 'text-gray-600 hover:text-[#8245ec]'} transition-colors`}
            aria-label="GitHub Profile"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/udayan-mal-abb377259/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${isDark ? 'text-gray-300 hover:text-[#8245ec]' : 'text-gray-600 hover:text-[#8245ec]'} transition-colors`}
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin size={24} />
          </a>
          <ThemeToggle />
        </div>

        {/* Mobile Menu Icon & Theme Toggle */}
        <div className="md:hidden flex items-center space-x-3">
          <ThemeToggle />
          {isOpen ? (
            <FiX
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setIsOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setIsOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Menu Items */}
      {isOpen && (
        <div className={`absolute top-20 left-1/2 transform -translate-x-1/2 w-4/5 ${
          isDark ? 'bg-[#050414]/90' : 'bg-white/90'
        } backdrop-blur-lg z-50 rounded-lg shadow-lg md:hidden border ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <ul className={`flex flex-col items-center space-y-4 py-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            {menuItems.map((item) => (
              <li
                key={item.id}
                className={`cursor-pointer hover:text-[#8245ec] transition-colors ${
                  activeSection === item.id ? "text-[#8245ec]" : ""
                }`}
              >
                <button onClick={() => handleMenuItemClick(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}
            <div className="flex space-x-4">
              <a
                href="https://github.com/udayan-mal"
                target="_blank"
                rel="noopener noreferrer"
                className={`${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/udayan-mal-abb377259/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
