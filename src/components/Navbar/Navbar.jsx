import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi"; 
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
        isScrolled ? "bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
    
      <div className='text-white py-5 flex justify-between items-center'> 
       {/* Logo */}
        <div className="text-lg font-semibold cursor-pointer">
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Rohit</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Mani</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Tripathy</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Desktop menu */}

        <ul className="hidden md:flex space-x-8  text-gray-300">
          {menuItems.map((item) => (
            <li
              key={item.id}
              className={`cursor-pointer hover:text-[#8245ec] ${
                activeSection === item.id ? "text-[#8245ec]" : ""
              }`}
            >
              <button onClick={() => handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Icons (Desktop) */}

        <div className="hidden md:flex space-x-5">
          <a href="https://github.com/rohitmanitripathy" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-gray-300 hover:text-[#8245ec]">
            <FaGithub size={22} />
          </a>
          <a href="https://www.linkedin.com/in/rohit-mani-tripathy-5548202ab" target="_blank" 
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-[#8245ec]">
            <FaLinkedin size={22} />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}

        <div className="md:hidden flex items-center" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </div>

        {isOpen && (
         <div className={`absolute top-full left-0 w-full transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"
        }`}>
            <ul className="flex flex-col items-center space-y-4 py-4 text-gray-300">
              {menuItems.map((item) => (
                <li
                  key={item.id}
                  className={`cursor-pointer hover:text-white ${
                    activeSection === item.id ? "text-[#8245ec]" : ""
                  }`}
                >
                  <button onClick={() => handleMenuItemClick(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
              <div className="flex space-x-4">
                <a href="https://github.com/rohitmanitripathy"
                 target="_blank" 
                 rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white">
                  <FaGithub size={22} />
                </a>
                <a href="https://www.linkedin.com/in/rohit-mani-tripathy-5548202ab" target="_blank"
                 rel="noopener noreferrer" 
                 className="text-gray-300 hover:text-white">
                  <FaLinkedin size={22} />
                </a>
              </div>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;