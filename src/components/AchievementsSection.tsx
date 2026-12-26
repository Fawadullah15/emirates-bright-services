import { motion } from 'motion/react';
import { Trophy, Award, Star, Medal, Target, Zap } from 'lucide-react';

export function AchievementsSection() {
  const achievements = [
    {
      icon: Trophy,
      stat: '150+',
      label: 'National Awards',
      description: 'Recognition in academic and extracurricular excellence',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Award,
      stat: '98%',
      label: 'University Placement',
      description: 'Students accepted into top-tier universities',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Star,
      stat: '45+',
      label: 'International Honors',
      description: 'Global competitions and collaborations',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Medal,
      stat: '500+',
      label: 'Scholarships Awarded',
      description: 'Merit-based financial support annually',
      color: 'from-purple-500 to-blue-500',
    },
  ];

  const highlights = [
    {
      year: '2024',
      title: 'National Science Olympiad Champions',
      description: 'Our students swept the top positions in the National Science Olympiad, demonstrating exceptional prowess in STEM fields.',
    },
    {
      year: '2024',
      title: 'International Debate Competition Winners',
      description: 'EBS debate team secured first place at the Global Youth Debate Championship in Geneva.',
    },
    {
      year: '2023',
      title: 'Innovation Award for Smart Campus',
      description: 'Recognized for implementing cutting-edge educational technology and sustainable campus practices.',
    },
    {
      year: '2023',
      title: 'Excellence in Arts & Culture',
      description: 'Multiple accolades in music, drama, and visual arts at national and international platforms.',
    },
  ];

  return (
    <section id="achievements" className="relative py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 backdrop-blur-sm mb-4">
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300">Legacy of Excellence</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Our <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-lg text-purple-200/70 max-w-2xl mx-auto">
            A testament to our commitment to excellence and the remarkable accomplishments of our students and faculty.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-20 rounded-3xl blur-2xl transition-opacity`}></div>
              
              {/* Card */}
              <div className="relative bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 h-full hover:border-purple-500/50 transition-all">
                {/* Icon */}
                <div className="relative mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-r ${achievement.color} blur-xl opacity-50 rounded-xl`}></div>
                  <div className={`relative bg-gradient-to-r ${achievement.color} p-3 rounded-xl inline-block`}>
                    <achievement.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Stat */}
                <div className="text-4xl sm:text-5xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                  {achievement.stat}
                </div>

                {/* Label */}
                <div className="text-lg text-white mb-3">{achievement.label}</div>

                {/* Description */}
                <p className="text-sm text-purple-200/70">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl text-center text-white mb-12">
            Recent <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Highlights</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="relative group"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* Card */}
                <div className="relative bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6 hover:border-purple-500/50 transition-all">
                  {/* Year Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm mb-4">
                    <Star className="w-4 h-4" />
                    {highlight.year}
                  </div>

                  {/* Content */}
                  <h4 className="text-xl text-white mb-3">{highlight.title}</h4>
                  <p className="text-purple-200/70">{highlight.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recognition Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-gradient-to-r from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 md:p-12">
            <div className="text-center">
              <Target className="w-12 h-12 mx-auto mb-4 text-purple-400" />
              <h3 className="text-2xl sm:text-3xl text-white mb-4">
                Ranked Among Top 10 Educational Institutions
              </h3>
              <p className="text-purple-200/70 max-w-2xl mx-auto mb-6">
                Consistently recognized for academic excellence, innovative teaching methodologies, and outstanding student outcomes by leading educational authorities.
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-purple-300/80">
                <span>🏆 National Education Awards 2024</span>
                <span>⭐ Excellence in STEM Education</span>
                <span>🎯 Best Campus Infrastructure</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
