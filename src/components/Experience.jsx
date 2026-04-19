import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "SDE Intern",
      company: "Augenblick",
      date: "Recent",
      description: "Working on software development, full-stack architecture, and building scalable solutions."
    },
    {
      role: "ML Intern",
      company: "Edunet Foundation",
      date: "Past",
      description: "Explored machine learning algorithms, trained models, and worked on real-world datasets."
    },
    {
      role: "AI & Cloud Intern",
      company: "IBM",
      date: "Past",
      description: "Gained hands-on experience with IBM Cloud services and applied Artificial Intelligence concepts."
    },
    {
      role: "AI & Green Skills Intern",
      company: "Shell",
      date: "Past",
      description: "Worked at the intersection of AI technology and sustainability initiatives."
    },
    {
      role: "Cybersecurity Intern",
      company: "VOIS",
      date: "Past",
      description: "Learned fundamentals of cybersecurity, vulnerability assessment, and securing applications."
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[150px] -z-10" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l border-white/20 ml-3 md:ml-6 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[17px] top-1 h-8 w-8 rounded-full bg-black border-2 border-cyan-400 flex items-center justify-center z-10 shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                <Briefcase size={14} className="text-cyan-400" />
              </div>

              <div className="glass rounded-xl p-6 hover:bg-white/5 transition-colors border border-white/5 hover:border-cyan-500/30 group">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {exp.role}
                  </h3>
                  <span className="text-sm font-medium text-cyan-400/80 bg-cyan-400/10 px-3 py-1 rounded-full w-fit mt-2 md:mt-0">
                    {exp.date}
                  </span>
                </div>
                <h4 className="text-lg text-purple-400 mb-4">{exp.company}</h4>
                <p className="text-gray-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
