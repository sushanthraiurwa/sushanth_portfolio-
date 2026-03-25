import React from 'react';
import Icon from './Icon';

const Experience = React.forwardRef((props, ref) => {

  const experienceData = [
    {
      role: "R&D Developer — PII Protection",
      company: "Samsung PRISM Program",
      period: "Jan 2026 – Present",
      points: [
        "Working on detecting PII leakage risks in mobile applications using AI-based analysis.",
        "Analyzing APKs through static analysis, permission inspection, and runtime behavior monitoring.",
        "Integrating dynamic instrumentation (Frida) for real-time validation of data leakage.",
        "Contributing to early-stage design of an AI system for automated risk classification."
      ]
    },
    {
      role: "Intern — Android Developer (Flutter)",
      company: "DevAppSys IT Solutions Pvt Ltd, Mangalore",
      period: "Jan 2024 – Apr 2024",
      points: [
        "Developed Android and Web applications using Dart and Flutter for a government modernization project.",
        "Integrated hardware devices including printers, barcode scanners, Bluetooth devices, and cash drawers.",
        "Implemented offline-first architecture using Hive for uninterrupted system usage.",
        "Designed secure authentication using access and refresh tokens.",
        "Built responsive UI for Android, tablets, and web platforms."
      ]
    },
    {
      role: "Senior Core Developer",
      company: "Code IO, Bangalore",
      period: "May 2025 – Present",
      points: [
        "Developed a leadership web portal for the 'Utsav' event using modern web technologies.",
        "Implemented real-time updates and participant tracking system.",
        "Collaborated with team members to design scalable and user-friendly interfaces."
      ]
    }
  ];

  return (
    <section ref={ref} id="experience" className="px-4 text-white min-h-screen flex flex-col justify-center">
      <div className="container mx-auto max-w-5xl">
        
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Work Experience</h2>

        <div className="space-y-8">
          {experienceData.map((exp, index) => (
            <div key={index} className="bg-[#111119]/50 border border-gray-800 rounded-xl p-6 md:p-8 hover:border-indigo-500/50 transition-all duration-300">

              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-indigo-600/20 p-3 rounded-full">
                  <Icon name="briefcase" className="w-6 h-6 text-indigo-300" />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <p className="text-gray-400 text-sm">{exp.company}</p>
                </div>

                <span className="text-sm text-gray-500 whitespace-nowrap">{exp.period}</span>
              </div>

              {/* Points */}
              <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
});

export default Experience;