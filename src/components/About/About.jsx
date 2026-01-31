import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile2.png';
import { useTheme } from '../../context/ThemeContext';

const About = () => {
  const { isDark } = useTheme();
  // Updated resume link
  const driveFileId = '18dgI2B5N0n6_7mij-1do-mAmiv4R_MPp';
  const viewUrl = `https://drive.google.com/file/d/${driveFileId}/view?usp=sharing`;
  const downloadUrl = `https://drive.google.com/uc?export=download&id=${driveFileId}`;

  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-2 leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className={`text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Udayan Mal
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className={isDark ? 'text-white' : 'text-gray-900'}>I am a </span>
            <ReactTypingEffect
              text={[
                'Fullstack Developer',
                'Open Source Contributor',
                'AI & ML Enthusiast',
                'Coder',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>
          {/* About Me Paragraph */}
          <p className={`text-base sm:text-lg md:text-lg mb-10 mt-8 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          I&apos;m a final-year Computer Science student at Guru Nanak Institute of Technology, exploring tech through hands-on projects, open-source contributions, and internships. I thrive on turning complex problems into elegant, user-friendly solutions and have built AI-powered tools like a finance tracker that simplifies budgeting and a resume builder that saves hours of work.

My passion extends beyond code to connecting with people and building communities. I&apos;ve represented premier fests like IIT Bombay&apos;s Mood Indigo and IIT Delhi&apos;s Rendezvous as a campus ambassador, honing my skills in leadership and collaborative outreach.

I further challenge myself by contributing to open source with GirlScript Summer of Code, publishing research on Ant Colony Optimization, and competing as a finalist at the Smart Bengal Hackathon 2024.

I&apos;m not just looking for a job; I&apos;m seeking a team where I can learn, grow, and build technology that creates a real impact.

          </p>
          {/* Resume Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-5">
            <a
              href={downloadUrl}
              className="inline-block text-white py-3 px-8 rounded-full text-lg font-bold transition duration-300 transform hover:scale-105"
              style={{
                background: 'linear-gradient(90deg, #8245ec, #a855f7)',
                boxShadow: isDark ? '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec' : '0 0 2px #8245ec, 0 0 10px #8245ec',
              }}
            >
              DOWNLOAD CV
            </a>
            <a
              href={viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-block py-3 px-8 rounded-full text-lg font-bold transition duration-300 ${isDark ? 'text-white bg-gray-800 hover:bg-purple-800' : 'text-gray-900 bg-gray-200 hover:bg-purple-200'}`}
            >
              VIEW CV
            </a>
          </div>
          
        </div>
        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Udayan Mal"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
