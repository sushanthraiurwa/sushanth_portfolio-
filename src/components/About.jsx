import React from 'react';
import { ParticleCard } from './ParticleCard';

const About = React.forwardRef((props, ref) => {

    const resumeLink = "https://drive.google.com/file/d/1MkHqrTSH9V7VR2ngOOYPesf2AB3k-k7e/view";

    return (
        <section ref={ref} id="about" className="px-4 text-white min-h-screen flex items-center">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">About Me</h2>

                <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-center">

                    {/* Profile Image */}
                    <div className="flex justify-center">
                        <img 
                            src="/sushanth.jpg"   // 👉 change image
                            alt="Sushanth Rai"
                            className="w-full max-w-sm aspect-square rounded-full object-cover border-4 border-indigo-500/50 shadow-2xl shadow-indigo-500/40"
                        />
                    </div>

                    <ParticleCard className="flex flex-col h-full transition-colors duration-300 hover:border-indigo-500">
                        <div className="flex flex-col gap-4 text-gray-300 h-full">

                            {/* Heading */}
                            <h3 className="text-3xl font-bold text-white">
                                Hi, I'm Sushanth Rai 
                                <span 
                                    className="inline-block" 
                                    style={{ animation: 'wave 2.5s infinite', transformOrigin: '70% 70%' }}
                                >
                                    👋
                                </span>
                            </h3>

                            {/* Intro Points */}
                            <ul className="list-disc list-inside space-y-2 text-base"> 
    <li>3rd-year Computer Science student at BMS College of Engineering (BMSCE).</li>
    <li>Founder of DCETVerse – a full-stack EdTech platform helping students prepare for DCET effectively.</li>
    <li>Full-Stack Developer skilled in React, Spring Boot, and scalable backend systems.</li>
    <li>Strong interest in AI/ML systems, RAG pipelines, and real-world problem solving.</li>
</ul>

                            {/* Achievements */}
                            <div>
                                <h4 className="text-2xl font-semibold text-white mt-4 mb-3">Achievements</h4>
                                <ul className="list-disc list-inside space-y-2 text-base">
    <li className="text-indigo-400 font-semibold">
        🚀 Founder of DCETVerse – Built and launched a full-stack EdTech platform for DCET preparation
    </li>
    <li className="text-indigo-400 font-semibold">
        🤖 Samsung PRISM Project – Working on AI-based PII Protection system
    </li>
    <li>🏆 DCET Rank 179 – Strong academic achievement</li>
    <li>👨‍💼 CSE Union Head – Leadership and team management</li>
</ul>
                            </div>

                            {/* Summary */}
                            <p className="text-base mt-3">
                                I enjoy building scalable systems and solving real-world problems using technology. 
                                I am currently preparing for software engineering roles and actively seeking 
                                opportunities where I can contribute, learn, and grow as a developer.
                            </p>

                            <div className="flex-grow"></div>

                            {/* Resume Button */}
                            <div className="text-center mt-6">
                                <a 
                                    href={resumeLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all duration-300 shadow-lg"
                                >
                                    My Resume
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                    </span>
                                </a>
                            </div>

                        </div>
                    </ParticleCard>
                </div>
            </div>
        </section>
    );
});

export default About;