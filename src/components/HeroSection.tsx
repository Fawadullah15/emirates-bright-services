import { motion } from 'motion/react';
import { Sparkles, Rocket, Award, Users } from 'lucide-react';

export function HeroSection() {
  const floatingIcons = [
    { Icon: Sparkles, position: 'top-20 left-10', delay: 0 },
    { Icon: Rocket, position: 'top-40 right-20', delay: 0.2 },
    { Icon: Award, position: 'bottom-32 left-20', delay: 0.4 },
    { Icon: Users, position: 'bottom-20 right-10', delay: 0.6 },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 backdrop-blur-sm"
            >
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-purple-300">Shaping Future Leaders Since 1985</span>
            </motion.div>

            {/* Main Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl sm:text-6xl lg:text-7xl text-white tracking-tight"
              >
                Welcome to{' '}
                <span className="block mt-2 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                  The Future of Education
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-purple-200/70 max-w-xl"
              >
                Empowering minds through innovative learning experiences. Where tradition meets technology to create tomorrow's innovators.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <button className="relative px-8 py-4 rounded-xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute inset-0 shadow-xl shadow-purple-500/50 group-hover:shadow-purple-500/80 transition-all"></div>
                <span className="relative text-white">Explore Programs</span>
              </button>
              <button className="relative px-8 py-4 rounded-xl overflow-hidden group border border-purple-500/30 hover:border-purple-500/60 transition-all">
                <div className="absolute inset-0 bg-purple-500/5 group-hover:bg-purple-500/10 transition-all"></div>
                <span className="relative text-purple-300 group-hover:text-purple-200">Schedule Visit</span>
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              {[
                { value: '5000+', label: 'Students' },
                { value: '95%', label: 'Success Rate' },
                { value: '200+', label: 'Expert Faculty' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-purple-300/60 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Glassmorphism Card with Holographic Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Floating Icons */}
            {floatingIcons.map(({ Icon, position, delay }, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: delay + 0.8, duration: 0.5 }}
                className={`absolute ${position} hidden lg:block`}
              >
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: delay,
                  }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-purple-500 blur-xl opacity-50 rounded-full"></div>
                  <div className="relative bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-purple-500/30 p-4 rounded-2xl">
                    <Icon className="w-6 h-6 text-purple-300" />
                  </div>
                </motion.div>
              </motion.div>
            ))}

            {/* Main Glassmorphism Card */}
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-3xl blur-2xl"></div>
              
              {/* Card */}
              <div className="relative bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 overflow-hidden">
                {/* Holographic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>

                {/* Campus Illustration Placeholder */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-purple-950/50 to-blue-950/50 border border-purple-500/20">
                  <img
                    src="https://images.unsplash.com/photo-1633987027569-a6599b632de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2FtcHVzJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2MzQ2MDQ5OHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Futuristic Campus"
                    className="w-full h-full object-cover opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent"></div>
                  
                  {/* Holographic Elements */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.5, 0.3],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                      }}
                      className="w-32 h-32 border-2 border-purple-400/50 rounded-full"
                    ></motion.div>
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: 0.5,
                      }}
                      className="absolute w-48 h-48 border-2 border-blue-400/30 rounded-full"
                    ></motion.div>
                  </div>
                </div>

                {/* Info Cards */}
                <div className="relative mt-6 grid grid-cols-2 gap-4">
                  {[
                    { icon: '🎓', title: 'World-Class', subtitle: 'Education' },
                    { icon: '🚀', title: 'Innovation', subtitle: 'Hub' },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + index * 0.2 }}
                      className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-sm border border-purple-500/20 rounded-xl p-4"
                    >
                      <div className="text-2xl mb-2">{item.icon}</div>
                      <div className="text-sm text-white">{item.title}</div>
                      <div className="text-xs text-purple-300/60">{item.subtitle}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-purple-400/30 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-purple-400 rounded-full"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}
