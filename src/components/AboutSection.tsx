import { motion } from 'motion/react';
import { Target, Heart, Lightbulb, Trophy } from 'lucide-react';

export function AboutSection() {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'Pursuing the highest standards in education and character development.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Building trust through honesty, transparency, and ethical practices.',
      gradient: 'from-blue-500 to-purple-500',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Embracing creativity and forward-thinking approaches to learning.',
      gradient: 'from-purple-500 to-blue-500',
    },
    {
      icon: Trophy,
      title: 'Achievement',
      description: 'Celebrating success and fostering a culture of continuous improvement.',
      gradient: 'from-pink-500 to-purple-500',
    },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background Elements */}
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
            <span className="text-sm text-purple-300">Discover EBS</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            About <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Our Institution</span>
          </h2>
          <p className="text-lg text-purple-200/70 max-w-2xl mx-auto">
            EBS has been at the forefront of educational excellence, blending time-honored traditions with cutting-edge innovation to nurture future leaders.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-purple-500 to-blue-500 rounded-full"></div>
              <div className="space-y-6 pl-6">
                <div>
                  <h3 className="text-2xl text-white mb-3">Our Story</h3>
                  <p className="text-purple-200/70 leading-relaxed">
                    Founded in 1985, EBS began with a vision to create an educational institution that would not only impart knowledge but also shape character and inspire innovation. Over the decades, we've evolved into a premier institution that seamlessly integrates traditional values with modern pedagogical approaches.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl text-white mb-3">Our Mission</h3>
                  <p className="text-purple-200/70 leading-relaxed">
                    To provide a transformative educational experience that empowers students to become critical thinkers, compassionate leaders, and lifelong learners who contribute meaningfully to society.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl text-white mb-3">Our Vision</h3>
                  <p className="text-purple-200/70 leading-relaxed">
                    To be recognized globally as a beacon of educational excellence, where innovation meets tradition, and every student discovers their unique potential to shape the future.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Image with Glassmorphism */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-3xl blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"></div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MzM4MTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Students Learning"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent"></div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h3 className="text-3xl text-center text-white mb-12">
            Our <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Core Values</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* Card */}
                <div className="relative bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6 h-full">
                  {/* Icon */}
                  <div className="relative mb-4">
                    <div className={`absolute inset-0 bg-gradient-to-r ${value.gradient} blur-xl opacity-50 rounded-xl`}></div>
                    <div className={`relative bg-gradient-to-r ${value.gradient} p-3 rounded-xl inline-block`}>
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h4 className="text-xl text-white mb-2">{value.title}</h4>
                  <p className="text-sm text-purple-200/70">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
