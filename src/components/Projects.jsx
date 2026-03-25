import React from 'react';

const Projects = React.forwardRef((props, ref) => {

  const projects = [
  {
    title: "DCETVerse",
    subtitle: "Founder & Lead Full-Stack Engineer",
    github: "https://github.com/yourusername/dcetverse",
    demo: "https://dcetverse.in",
    description: [
      "Built a student-first DCET preparation platform with structured notes, contests, practice tests, analytics, and official updates.",
      "Designed a weekly contest lifecycle converting live contests into reusable practice tests.",
      "Implemented an AI-powered doubt solver using RAG restricted to verified academic content.",
      "Developed secure role-based access using JWT and RBAC.",
      "Integrated email system (Brevo), analytics (Google Analytics), and cloud deployment."
    ],
    tech: ["React", "Spring Boot", "MongoDB Atlas", "JWT", "RBAC", "RAG", "Cloudinary"]
  },
  {
    title: "GymBRO",
    subtitle: "AI-Based Workout Posture Correction System",
    github: "#",
    demo: "#",
    description: [
      "Built a computer vision-based posture tracking system using OpenCV and MediaPipe.",
      "Engineered logic to detect incorrect exercise form during workouts.",
      "Calculated joint angles to analyze movements.",
      "Provided real-time corrective feedback and performance metrics."
    ],
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy", "Computer Vision"]
  },
  {
    title: "Cash Counter",
    subtitle: "Internship Project – Flutter App",
    github: "#",
    demo: "#",
    description: [
      "Developed a government workflow automation system during internship.",
      "Integrated barcode scanners, printers, and hardware devices.",
      "Built offline-first architecture using Hive database.",
      "Designed responsive UI for Android and tablet devices."
    ],
    tech: ["Flutter", "Dart", "Hive", "Android"]
  },
  
  {
    title: "Samsung PRISM Project",
    subtitle: "R&D – PII Protection System (Ongoing)",
    github: "#",
    demo: "#",
    description: [
      "Working on detecting PII leakage risks in mobile applications using static and dynamic analysis.",
      "Performing APK decompilation and permission analysis.",
      "Integrating AI-based models for risk classification.",
      "Using runtime instrumentation (Frida) to validate real-time data leakage."
    ],
    tech: ["Python", "Frida", "Static Analysis", "AI", "Security"]
  }
];

  return (
    <section ref={ref} id="projects" className="min-h-screen flex flex-col justify-center text-white px-4 py-10">
      <div className="container mx-auto max-w-7xl">
        
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Projects</h2>
        <p className="text-lg text-gray-400 text-center mb-16">
          A showcase of my work across full-stack development, AI systems, and real-world problem solving.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-[#111119]/50 border border-gray-800 rounded-xl p-6 flex flex-col hover:border-indigo-500/50 transition-all duration-300">
              
              {/* Title */}
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="text-sm text-indigo-400">{project.subtitle}</p>
              </div>

              {/* Description */}
              <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm mb-4">
                {project.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              <div className="flex-grow"></div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span key={i} className="bg-gray-800 text-indigo-300 text-xs font-semibold px-3 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">

  {/* DCETVerse → ONLY LIVE */}
  {project.title === "DCETVerse" && (
    
    <a href={project.demo} target="_blank" rel="noopener noreferrer"
      className="w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg">
      Visit Platform 🚀
    </a>
    
  )}

  {/* GymBRO → GitHub */}
  {project.title === "GymBRO" && (
    <a href={project.github} target="_blank" rel="noopener noreferrer"
      className="w-full text-center bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg">
      View Code
    </a>
  )}

  {/* Cash Counter → Private */}
  {project.title === "Cash Counter" && (
    <span className="w-full text-center text-gray-500 py-2">
      Private (Internship Project)
    </span>
  )}

  {/* PRISM → Ongoing */}
  {project.title === "Samsung PRISM Project" && (
    <span className="w-full text-center text-yellow-400 py-2">
      Ongoing Research 🚧
    </span>
  )}

</div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
});

export default Projects;