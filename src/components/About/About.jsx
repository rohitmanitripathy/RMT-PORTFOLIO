
import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile2.png';


const About = () => {
  return (
    <section id="about" className='py-40 px-[7vw] md:px-[7vw] lg:px-[20vw] font-mono mt-16 md:mt-24 lg:mt-32'> 
      <div className='flex flex-col md:flex-row md:space-x-10 lg:space-x-20 items-center md:items-start'>
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Rohit Mani Tripathy
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>
            <span style={{ color: '#8245ec' }}>
              <Typewriter
                words={['Fullstack Developer', 'Developer', 'Coder', 'Tech Enthusiast' ]}
                loop={0} // 0 means infinite
                cursor
                cursorStyle='|'
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </span>
          </h3>
          {/* Description Paragraph */}
          <p className="text-gray-300 mb-10 text-base sm:text-lg md:text-xl leading-relaxed">
            "I am a Fullstack Developer and dedicated coder specializing in the MERN stack. I build responsive, user-centric web applications with a focus on performance and clean architecture. Enthusiastic about technology and always looking for the next challenge to build, learn, and grow."
          </p>
     
              <a
                href="./Images/RMT_Resume.pdf"
                className="border border-[#a5a488] w-[170px] bg-green-500 hover:bg-green-600 text-center text-white text-[16px] sm:text-[18px] md:text-[20px] font-bold rounded-lg p-[12px] sm:p-[15px]"
                download
              >
                Download CV
              </a>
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
              alt="Rohit Mani Tripathy"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>

      </div>
    </section>
  );
}

export default About;