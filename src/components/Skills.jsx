import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: 90, color: "bg-cyan-400" },
        { name: "JavaScript", level: 85, color: "bg-yellow-400" },
        { name: "HTML/CSS", level: 95, color: "bg-orange-500" },
        { name: "Tailwind CSS", level: 90, color: "bg-teal-400" }
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", level: 80, color: "bg-green-500" },
        { name: "MongoDB", level: 85, color: "bg-green-600" },
        { name: "Express.js", level: 80, color: "bg-gray-400" },
        { name: "REST APIs", level: 90, color: "bg-blue-500" }
      ]
    },
    {
      title: "Cloud & Emerging Tech",
      skills: [
        { name: "AI / ML Basics", level: 70, color: "bg-purple-500" },
        { name: "Cloud (OCI)", level: 65, color: "bg-red-500" },
        { name: "Cybersecurity Basics", level: 60, color: "bg-blue-800" },
        { name: "Version Control (Git)", level: 85, color: "bg-orange-600" }
      ]
    }
  ];

  const floatingBadges = [
    "MERN Stack", "React", "Node.js", "MongoDB", "AI/ML", "Cloud", "Cybersecurity", "Git", "Problem Solving"
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-1/3 w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">Technical Arsenal</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {floatingBadges.map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="px-6 py-3 rounded-full glass font-medium text-gray-300 border border-white/10 hover:border-cyan-400/50 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-default"
            >
              {badge}
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="glass rounded-2xl p-8 border border-white/5"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-cyan-500 rounded-full"></span>
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                      <span className="text-sm font-medium text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-black/50 rounded-full h-2.5 outline outline-1 outline-white/5">
                      <motion.div
                        className={`h-2.5 rounded-full ${skill.color} shadow-[0_0_10px_currentColor] opacity-80`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
