import React from 'react';
import BlurText from './BlurText';    

const Home = React.forwardRef(({ scrollToSection }, ref) => {
    return (
        <section 
            ref={ref} 
            id="home" 
            className="relative min-h-screen flex items-center justify-center text-white px-4 overflow-hidden"
        >
            <div className="relative z-10 text-center px-4 flex flex-col items-center">
                
                {/* Name */}
                <BlurText
                    text="Hi, I'm Sushanth Rai"
                    className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight"
                    delay={150}
                    animateBy="words"
                    direction="top"
                />

                {/* Role + Identity */}
                <BlurText
                    text="3rd Year CSE @ BMSCE | Full-Stack Developer | AI Enthusiast"
                    className="text-lg md:text-2xl text-indigo-300 mb-6 font-light max-w-2xl"
                    delay={100}
                    animateBy="words"
                    direction="top"
                />

                {/* Short Impact Line (VERY IMPORTANT 🔥) */}
                <p className="text-gray-300 max-w-xl mb-8 text-sm md:text-base">
                    I build scalable full-stack applications and AI-powered systems, 
                    focusing on solving real-world problems in education and automation.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap justify-center gap-4">
                    
                    <a 
                        href="#projects" 
                        onClick={(e) => { 
                            e.preventDefault(); 
                            scrollToSection('projects'); 
                        }} 
                        className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-all duration-300 text-lg"
                    >
                        View My Work
                    </a>

                    <a 
                        href="#contact" 
                        onClick={(e) => { 
                            e.preventDefault(); 
                            scrollToSection('contact'); 
                        }} 
                        className="bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-all duration-300 text-lg"
                    >
                        Contact Me
                    </a>

                    {/* Resume Button 🔥 */}
                    <a 
                        href="https://drive.google.com/file/d/1MkHqrTSH9V7VR2ngOOYPesf2AB3k-k7e/view" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-all duration-300 text-lg"
                    >
                        View Resume
                    </a>
                </div>

                {/* Social Links */}
                <div className="mt-6 flex gap-6 text-sm text-gray-400">
                    <a 
                        href="https://github.com/sushanthraiurwa" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        GitHub
                    </a>
                    <a 
                        href="https://www.linkedin.com/in/sushanth-rai/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        LinkedIn
                    </a>
                </div>

            </div>
        </section>
    );
});

export default Home;