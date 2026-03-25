import React from 'react';

const Skills = React.forwardRef((props, ref) => {

  const skillsData = [
  {
    category: "Languages & Core",
    skills: [
      { name: "Java", logo: "/logos/java.svg" },
      { name: "Python", logo: "/logos/python.svg" },
      { name: "JavaScript", logo: "/logos/javascript.svg" },
      { name: "SQL", logo: "/logos/sql.png" }, // correct
      { name: "C", logo: "/logos/c.svg" }
    ]
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", logo: "/logos/react.svg" },
      { name: "Tailwind CSS", logo: "/logos/tailwindcss.svg" },
      { name: "HTML", logo: "/logos/html.svg" },
      { name: "CSS", logo: "/logos/css.svg" },
      { name: "Vite", logo: "/logos/vite.svg" }
    ]
  },
   {
  category: "Mobile Development",
  skills: [
    { name: "Flutter", logo: "/logos/flutter.svg" },
    { name: "Dart", logo: "/logos/dart.svg" }
  ]
},
{
    category: "Databases",
    skills: [
      { name: "MongoDB", logo: "/logos/mongodb.svg" },
      { name: "MySQL", logo: "/logos/mysql.svg" }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Spring Boot", logo: "/logos/spring.svg" },
      { name: "Node.js", logo: "/logos/nodejs.svg" },
      { name: "Express.js", logo: "/logos/express.svg" },
      { name: "REST APIs", logo: "/logos/restapi.png" },
      { name: "JWT Auth", logo: "/logos/jwt.png" }
    ]
  },
  
  
 
  {
  category: "AI / ML",
  skills: [
    { name: "Computer Vision", logo: "/logos/cv.png" },
    { name: "OpenCV", logo: "/logos/opencv.svg" },
    { name: "MediaPipe", logo: "/logos/mediapipe.png" },
    { name: "NumPy", logo: "/logos/numpy.svg" },
    { name: "Scikit-learn", logo: "/logos/Scikit_learn.svg" },
    { name: "RAG Systems", logo: "/logos/rag.png" },
    { name: "LLMs (Gemini API)", logo: "/logos/llm.png" }
  ]
},
  {
  category: "Cloud & DevOps",
  skills: [
    { name: "Microsoft Azure", logo: "/logos/azure.svg" },
    { name: "Vercel", logo: "/logos/vercel.png" },
    { name: "Firebase", logo: "/logos/firebase.svg" },
    { name: "Cloudinary", logo: "/logos/cloudinary.svg" },
    { name: "Brevo", logo: "/logos/brevo.png" }
  ]
},
  
{
  category: "Tools",
  skills: [
    { name: "Git", logo: "/logos/git.svg" },
    { name: "GitHub", logo: "/logos/github.svg" },
    { name: "Postman", logo: "/logos/postman.svg" }
  ]
}
];

  return (
    <section ref={ref} id="skills" className="min-h-screen flex flex-col justify-center text-white px-4 py-20">
      <div className="container mx-auto max-w-7xl">
        
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Skills</h2>
        <p className="text-lg text-gray-400 text-center mb-16">
          My technical toolkit, focused on building scalable full-stack and AI-powered applications.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((category, index) => (
            <div key={index} className="bg-[#111119]/50 border border-gray-800 rounded-xl p-6 hover:border-indigo-500/50 transition-colors duration-300">
              
              <h3 className="text-2xl font-bold text-white mb-6">{category.category}</h3>

              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill, sIndex) => (
                  <div key={sIndex} className="flex items-center gap-3 bg-gray-800/80 rounded-lg px-4 py-2 hover:scale-105 transition-transform">
                    <img src={skill.logo} alt={skill.name} className="w-6 h-6" />
                    <span className="font-medium text-gray-300">{skill.name}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
});

export default Skills;