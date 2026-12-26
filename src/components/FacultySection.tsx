import { motion } from 'motion/react';
import { Users, BookOpen, Award, Heart } from 'lucide-react';

export function FacultySection() {
  const facultyMembers = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Head of Sciences',
      expertise: 'Physics & Research',
      image: 'https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhY2hlcnMlMjBwcm9mZXNzb3JzfGVufDF8fHx8MTc2MzQ2MDQ5OHww&ixlib=rb-4.1.0&q=80&w=1080',
      qualifications: 'PhD in Quantum Physics, MIT',
    },
    {
      name: 'Prof. James Chen',
      role: 'Director of Technology',
      expertise: 'Computer Science & AI',
      image: 'https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhY2hlcnMlMjBwcm9mZXNzb3JzfGVufDF8fHx8MTc2MzQ2MDQ5OHww&ixlib=rb-4.1.0&q=80&w=1080',
      qualifications: 'MS Computer Science, Stanford',
    },
    {
      name: 'Dr. Amelia Rodriguez',
      role: 'Arts & Humanities Lead',
      expertise: 'Literature & Philosophy',
      image: 'https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhY2hlcnMlMjBwcm9mZXNzb3JzfGVufDF8fHx8MTc2MzQ2MDQ5OHww&ixlib=rb-4.1.0&q=80&w=1080',
      qualifications: 'PhD in Comparative Literature, Oxford',
    },
    {
      name: 'Prof. Michael Thompson',
      role: 'Mathematics Department',
      expertise: 'Advanced Mathematics',
      image: 'https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhY2hlcnMlMjBwcm9mZXNzb3JzfGVufDF8fHx8MTc2MzQ2MDQ5OHww&ixlib=rb-4.1.0&q=80&w=1080',
      qualifications: 'PhD in Applied Mathematics, Cambridge',
    },
  ];

  const stats = [
    {
      icon: Users,
      value: '200+',
      label: 'Expert Educators',
      color: 'from-purple-500 to-blue-500',
    },
    {
      icon: BookOpen,
      value: '15:1',
      label: 'Student-Teacher Ratio',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Award,
      value: '85%',
      label: 'PhD Holders',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Heart,
      value: '25+',
      label: 'Years Avg. Experience',
      color: 'from-pink-500 to-purple-500',
    },
  ];

  return (
    <section id="faculty" className="relative py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>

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
            <span className="text-sm text-purple-300">Meet Our Team</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Expert <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Faculty</span>
          </h2>
          <p className="text-lg text-purple-200/70 max-w-2xl mx-auto">
            Our distinguished faculty brings together world-class expertise, passion for teaching, and dedication to student success.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity`}></div>
              <div className="relative bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6 text-center">
                <div className="relative mb-4">
                  <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} blur-lg opacity-50 rounded-xl`}></div>
                  <div className={`relative bg-gradient-to-r ${stat.color} p-3 rounded-xl inline-block`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-purple-200/70">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Faculty Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {facultyMembers.map((faculty, index) => (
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
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              {/* Card */}
              <div className="relative bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-xl border border-purple-500/30 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={faculty.image}
                    alt={faculty.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-purple-900/50 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl text-white mb-1">{faculty.name}</h3>
                  <div className="text-sm text-purple-300 mb-2">{faculty.role}</div>
                  <div className="text-xs text-purple-200/70 mb-3">{faculty.expertise}</div>
                  <div className="text-xs text-purple-200/50 border-t border-purple-500/20 pt-3">
                    {faculty.qualifications}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Faculty Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-gradient-to-r from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl text-white mb-4">
                  Why Our <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Faculty Excels</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm">
                      ✓
                    </div>
                    <div>
                      <div className="text-white mb-1">Research Excellence</div>
                      <div className="text-sm text-purple-200/70">Active contributors to leading academic journals and research programs</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm">
                      ✓
                    </div>
                    <div>
                      <div className="text-white mb-1">Innovative Teaching</div>
                      <div className="text-sm text-purple-200/70">Utilizing cutting-edge pedagogical methods and technology</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm">
                      ✓
                    </div>
                    <div>
                      <div className="text-white mb-1">Student-Centered Approach</div>
                      <div className="text-sm text-purple-200/70">Dedicated mentorship and personalized guidance for every student</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-2xl blur-xl"></div>
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-purple-500/30">
                  <img
                    src="https://images.unsplash.com/photo-1674653760708-f521366e5cde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaWJyYXJ5JTIwYm9va3N8ZW58MXx8fHwxNzYzNDU1NTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Faculty Excellence"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
