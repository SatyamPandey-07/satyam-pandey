import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Mic, Star } from 'lucide-react';

const Achievements = () => {
  const items = [
    {
      title: "Open Source Contributor",
      description: "Contributed to multiple open-source programs like SWOC, WOCS, and ECWoC. Mentored and helped peers in their open-source journey.",
      icon: <Star className="w-6 h-6 text-yellow-400" />
    },
    {
      title: "Campus Ambassador @ IIT Delhi",
      description: "Represented the campus at large-scale tech events and hackathons organized by IIT Delhi.",
      icon: <Users className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Campus Ambassador @ IIT Gandhinagar",
      description: "Led the campus community for various developmental and technological initiatives.",
      icon: <Mic className="w-6 h-6 text-cyan-400" />
    },
    {
      title: "Google Student Ambassador",
      description: "Facilitated Google Cloud technologies and student developer club activities on campus.",
      icon: <Award className="w-6 h-6 text-green-400" />
    }
  ];

  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Achievements & Community</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-6 rounded-2xl flex items-start gap-6 hover:bg-white/5 transition-all border border-white/5 hover:border-white/20 group"
            >
              <div className="p-4 rounded-full bg-black/50 border border-white/10 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
