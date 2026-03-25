import React from 'react';
import Icon from './Icon';

const Footer = () => {
    const socialLinks = {
        email: 'mailto:sushanthraikpt@gmail.com', // 🔥 IMPORTANT
        linkedin: 'https://www.linkedin.com/in/sushanth-rai/',
        github: 'https://github.com/sushanthraiurwa',
    };

    const resumeLink = "https://drive.google.com/file/d/1MkHqrTSH9V7VR2ngOOYPesf2AB3k-k7e/view";

    return (
        <footer className="py-20 text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">

                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Let’s Connect 🚀</h2>
                    <p className="text-lg text-gray-400">
                        Open to opportunities, collaborations, and building impactful products.
                    </p>
                </div>

                {/* Links */}
                <div className="bg-[#111119]/50 border border-gray-800 rounded-2xl p-6 md:p-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

                        {/* Email */}
                        <a href={socialLinks.email} className="group flex flex-col items-center gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-gray-800/50">
                            <Icon name="mail" className="w-8 h-8 text-gray-400 group-hover:text-indigo-400" />
                            <span className="font-semibold text-lg">Email</span>
                        </a>

                        {/* LinkedIn */}
                        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-gray-800/50">
                            <Icon name="linkedin" className="w-8 h-8 text-gray-400 group-hover:text-indigo-400" />
                            <span className="font-semibold text-lg">LinkedIn</span>
                        </a>

                        {/* GitHub */}
                        <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-gray-800/50">
                            <Icon name="github" className="w-8 h-8 text-gray-400 group-hover:text-indigo-400" />
                            <span className="font-semibold text-lg">GitHub</span>
                        </a>

                        {/* Resume */}
                        <a href={resumeLink} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-gray-800/50">
                            <Icon name="file" className="w-8 h-8 text-gray-400 group-hover:text-indigo-400" />
                            <span className="font-semibold text-lg">Resume</span>
                        </a>

                    </div>
                </div>

                {/* Bottom */}
                <div className="text-center text-gray-500 mt-12">
                    <p>© {new Date().getFullYear()} Sushanth Rai. All Rights Reserved.</p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;