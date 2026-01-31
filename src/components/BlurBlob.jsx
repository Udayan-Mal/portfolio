// components/BlurBlob.jsx
import PropTypes from 'prop-types';
import { useTheme } from '../context/ThemeContext';

const BlurBlob = ({ position = { top: '50%', left: '50%' }, size = { width: '30%', height: '30%' } }) => {
  const { isDark } = useTheme();
  const { top, left } = position;
  const { width, height } = size;

  return (
    <div
      className="absolute"
      style={{
        top: top,
        left: left,
        width: width,
        height: height,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div
        className={`w-full h-full rounded-full blur-3xl animate-blob transition-opacity duration-300 ${
          isDark ? 'bg-purple-500 opacity-20' : 'bg-purple-400 opacity-10'
        }`}
      ></div>
    </div>
  );
};

// Define prop types
BlurBlob.propTypes = {
  position: PropTypes.shape({
    top: PropTypes.string.isRequired,
    left: PropTypes.string.isRequired,
  }),
  size: PropTypes.shape({
    width: PropTypes.string.isRequired,
    height: PropTypes.string.isRequired,
  }),
};

export default BlurBlob;
