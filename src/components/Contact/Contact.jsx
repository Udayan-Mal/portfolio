import { useRef, useState, lazy, Suspense } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTheme } from "../../context/ThemeContext";

// Lazy load 3D component
const ContactBackground3D = lazy(() => 
  import('../3D/SectionBackgrounds').then(module => ({ default: module.ContactBackground3D }))
);

const Contact = () => {
  const form = useRef();
  const [isLoading, setIsLoading] = useState(false);
  const { isDark } = useTheme();

  const sendEmail = (e) => {
    e.preventDefault();
    setIsLoading(true);

    emailjs
      .sendForm(
        "service_5tu6okm",  // Replace with your EmailJS Service ID
        "template_26rmd0g",  // Replace with your EmailJS Template ID
        form.current,
        "3MCtUZByY6NQmIECf"  // Replace with your EmailJS Public Key
      )
      .then(
        () => {
          setIsLoading(false);
          form.current.reset(); // Reset form fields after sending
          toast.success("Message sent successfully! ✅", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: isDark ? "dark" : "light",
          });
        },
        (error) => {
          setIsLoading(false);
          console.error("Error sending message:", error);
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: isDark ? "dark" : "light",
          });
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] overflow-hidden"
    >
      {/* 3D Background */}
      <Suspense fallback={null}>
        <ContactBackground3D />
      </Suspense>
      
      {/* Toast Container */}
      <ToastContainer />

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>CONTACT</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className={`mt-4 text-lg font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          I&apos;d love to hear from you—reach out for any opportunities or questions!
        </p>
      </div>

      {/* Contact Form */}
      <div className={`mt-8 w-full max-w-md p-6 rounded-lg shadow-lg border transition-colors duration-300 ${
        isDark 
          ? 'bg-[#0d081f] border-gray-700' 
          : 'bg-white border-gray-200'
      }`}>
        <h3 className={`text-xl font-semibold text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Connect With Me <span className="ml-1">🚀</span>
        </h3>

        <form ref={form} onSubmit={sendEmail} className="mt-4 flex flex-col space-y-4">
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className={`w-full p-3 rounded-md border focus:outline-none focus:border-purple-500 transition-colors ${
              isDark 
                ? 'bg-[#131025] text-white border-gray-600 placeholder-gray-500' 
                : 'bg-gray-50 text-gray-900 border-gray-300 placeholder-gray-400'
            }`}
          />
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className={`w-full p-3 rounded-md border focus:outline-none focus:border-purple-500 transition-colors ${
              isDark 
                ? 'bg-[#131025] text-white border-gray-600 placeholder-gray-500' 
                : 'bg-gray-50 text-gray-900 border-gray-300 placeholder-gray-400'
            }`}
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className={`w-full p-3 rounded-md border focus:outline-none focus:border-purple-500 transition-colors ${
              isDark 
                ? 'bg-[#131025] text-white border-gray-600 placeholder-gray-500' 
                : 'bg-gray-50 text-gray-900 border-gray-300 placeholder-gray-400'
            }`}
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="4"
            required
            className={`w-full p-3 rounded-md border focus:outline-none focus:border-purple-500 transition-colors ${
              isDark 
                ? 'bg-[#131025] text-white border-gray-600 placeholder-gray-500' 
                : 'bg-gray-50 text-gray-900 border-gray-300 placeholder-gray-400'
            }`}
          />
          
          {/* Send Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
