import { useTheme } from '../../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = () => {
  const { toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-16 h-8 rounded-full p-1 transition-all duration-500 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-transparent"
      style={{
        background: isDark 
          ? 'linear-gradient(to right, #1a1a2e, #16213e)' 
          : 'linear-gradient(to right, #87CEEB, #FFE4B5)',
      }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      role="switch"
      aria-checked={isDark}
    >
      {/* Stars for dark mode */}
      <div className={`absolute inset-0 overflow-hidden rounded-full transition-opacity duration-500 ${isDark ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute top-1 left-2 w-1 h-1 bg-white rounded-full animate-pulse" />
        <div className="absolute top-3 left-4 w-0.5 h-0.5 bg-white rounded-full animate-pulse delay-100" />
        <div className="absolute top-2 left-6 w-0.5 h-0.5 bg-white rounded-full animate-pulse delay-200" />
      </div>

      {/* Clouds for light mode */}
      <div className={`absolute inset-0 overflow-hidden rounded-full transition-opacity duration-500 ${isDark ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute top-1 right-3 w-3 h-1.5 bg-white/60 rounded-full" />
        <div className="absolute top-3 right-5 w-2 h-1 bg-white/40 rounded-full" />
      </div>

      {/* Toggle Circle with Icon */}
      <div
        className={`absolute top-1 w-6 h-6 rounded-full shadow-lg transform transition-all duration-500 ease-in-out flex items-center justify-center ${
          isDark 
            ? 'translate-x-8 bg-gray-800 shadow-purple-500/30' 
            : 'translate-x-0 bg-yellow-300 shadow-orange-500/30'
        }`}
      >
        {isDark ? (
          <FiMoon className="w-3.5 h-3.5 text-purple-300" />
        ) : (
          <FiSun className="w-3.5 h-3.5 text-orange-500" />
        )}
      </div>

      {/* Glow effect */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-500 ${
          isDark 
            ? 'shadow-[0_0_15px_rgba(130,69,236,0.3)]' 
            : 'shadow-[0_0_15px_rgba(255,200,100,0.4)]'
        }`}
      />
    </button>
  );
};

export default ThemeToggle;
