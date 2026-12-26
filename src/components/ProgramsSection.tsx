import { motion } from 'motion/react';
import { BookOpen, Microscope, Palette, Code, Globe, Calculator } from 'lucide-react';

export function ProgramsSection() {
  const programs = [
    {
      icon: BookOpen,
      title: 'Humanities & Arts',
      description: 'Literature, History, Philosophy, and Creative Arts programs designed to cultivate critical thinking.',
      color: 'from-purple-500 to-pink-500',
      subjects: ['Literature', 'History', 'Philosophy', 'Languages'],
    },
    {
      icon: Microscope,
      title: 'Science & Research',
      description: 'Advanced scientific programs with state-of-the-art laboratories and research opportunities.',
      color: 'from-blue-500 to-cyan-500',
      subjects: ['Physics', 'Chemistry', 'Biology', 'Environmental Science'],
    },
    {
      icon: Calculator,
      title: 'Mathematics',
      description: 'Comprehensive mathematics curriculum from foundations to advanced calculus and statistics.',
      color: 'from-purple-500 to-blue-500',
      subjects: ['Algebra', 'Calculus', 'Statistics', 'Applied Math'],
    },
    {
      icon: Code,
      title: 'Technology & Computing',
      description: 'Cutting-edge computer science and technology programs preparing students for the digital age.',
      color: 'from-cyan-500 to-blue-500',
      subjects: ['Programming', 'AI & ML', 'Cybersecurity', 'Robotics'],
    },
    {
      icon: Globe,
      title: 'Social Sciences',
      description: 'Understanding society, economics, and human behavior through comprehensive social studies.',
      color: 'from-pink-500 to-purple-500',
      subjects: ['Economics', 'Psychology', 'Sociology', 'Geography'],
    },
    {
      icon: Palette,
      title: 'Creative Arts',
      description: 'Nurturing artistic talent through music, visual arts, drama, and multimedia design.',
      color: 'from-purple-500 to-pink-500',
      subjects: ['Music', 'Visual Arts', 'Drama', 'Digital Design'],
    },
  ];

  return (
    <section id="programs" className="relative py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>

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
            <span className="text-sm text-purple-300">Explore Excellence</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Academic <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Programs</span>
          </h2>
          <p className="text-lg text-purple-200/70 max-w-2xl mx-auto">
            Discover our comprehensive range of programs designed to unlock your potential and prepare you for a successful future.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-0 group-hover:opacity-20 rounded-3xl blur-2xl transition-opacity`}></div>
              
              {/* Card */}
              <div className="relative bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 h-full hover:border-purple-500/50 transition-all">
                {/* Holographic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 rounded-3xl"></div>
                
                {/* Icon */}
                <div className="relative mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-r ${program.color} blur-xl opacity-50 rounded-2xl`}></div>
                  <div className={`relative bg-gradient-to-r ${program.color} p-4 rounded-2xl inline-block`}>
                    <program.icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl text-white mb-3">{program.title}</h3>
                <p className="text-purple-200/70 mb-6">{program.description}</p>

                {/* Subjects */}
                <div className="space-y-2">
                  <div className="text-sm text-purple-300/80">Key Areas:</div>
                  <div className="flex flex-wrap gap-2">
                    {program.subjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-200"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Learn More Link */}
                <div className="mt-6 pt-6 border-t border-purple-500/20">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm text-purple-300 hover:text-purple-200 transition-colors group/link"
                  >
                    <span>Learn More</span>
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="relative px-8 py-4 rounded-xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute inset-0 shadow-xl shadow-purple-500/50 group-hover:shadow-purple-500/80 transition-all"></div>
              <span className="relative text-white">Download Prospectus</span>
            </button>
            <button className="relative px-8 py-4 rounded-xl overflow-hidden group border border-purple-500/30 hover:border-purple-500/60 transition-all">
              <div className="absolute inset-0 bg-purple-500/5 group-hover:bg-purple-500/10 transition-all"></div>
              <span className="relative text-purple-300 group-hover:text-purple-200">Schedule Consultation</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
