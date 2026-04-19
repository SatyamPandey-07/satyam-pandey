import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Globe, Server } from 'lucide-react';

const About = () => {
  const cards = [
    {
      title: "Full-Stack Web Dev",
      description: "Building scalable and performant modern web applications using the MERN stack with clean UI/UX.",
      icon: <Globe className="w-8 h-8 text-cyan-400" />,
      delay: 0.2
    },
    {
      title: "AI Integration",
      description: "Passionate about working with AI-driven applications, NLP concepts, and intelligent web integrations.",
      icon: <BrainCircuit className="w-8 h-8 text-purple-400" />,
      delay: 0.3
    },
    {
      title: "Backend Architecture",
      description: "Developing robust APIs, efficient databases, and optimizing backend systems for scale.",
      icon: <Server className="w-8 h-8 text-blue-400" />,
      delay: 0.4
    },
    {
      title: "Problem Solving",
      description: "Solved 150+ coding problems and continuously improving logic and algorithmic thinking.",
      icon: <Code2 className="w-8 h-8 text-green-400" />,
      delay: 0.5
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">About Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 glass rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-cyan-400 to-purple-500"></div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I’m a Full-Stack Web Developer and AI enthusiast passionate about building modern, scalable, and user-centric digital solutions. I specialize in the MERN stack and enjoy transforming ideas into performant applications with clean UI/UX and efficient backend architecture.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I actively explore Artificial Intelligence, Machine Learning, and Cloud technologies. I’ve worked on AI-driven applications, NLP concepts, and intelligent web integrations through multiple internships.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I am deeply involved in open-source communities as a contributor, mentor, and campus ambassador.
            </p>
          </motion.div>

          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: card.delay }}
                className="glass rounded-xl p-6 hover:bg-white/10 transition-colors border border-white/5 hover:border-white/20 group"
              >
                <div className="mb-4 p-3 bg-black/50 rounded-lg inline-block group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-sm text-gray-400">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
