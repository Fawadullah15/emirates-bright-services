import { motion } from 'motion/react';
import { FileText, Calendar, CheckCircle, UserPlus, Download, Clock } from 'lucide-react';

export function AdmissionsSection() {
  const process = [
    {
      step: '01',
      icon: FileText,
      title: 'Submit Application',
      description: 'Complete the online application form with required documents and academic records.',
      color: 'from-purple-500 to-blue-500',
    },
    {
      step: '02',
      icon: Calendar,
      title: 'Entrance Assessment',
      description: 'Participate in our comprehensive entrance examination and interview process.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      step: '03',
      icon: CheckCircle,
      title: 'Review & Selection',
      description: 'Application review by our admissions committee based on merit and potential.',
      color: 'from-cyan-500 to-purple-500',
    },
    {
      step: '04',
      icon: UserPlus,
      title: 'Enrollment',
      description: 'Receive acceptance letter and complete enrollment formalities to join EBS.',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const requirements = [
    'Completed application form',
    'Academic transcripts and certificates',
    'Entrance examination scores',
    'Letter of recommendation',
    'Personal statement or essay',
    'Recent passport-size photographs',
  ];

  const deadlines = [
    { title: 'Early Admission', date: 'December 15, 2024', status: 'Open' },
    { title: 'Regular Admission', date: 'March 15, 2025', status: 'Open' },
    { title: 'Late Admission', date: 'June 30, 2025', status: 'Upcoming' },
  ];

  return (
    <section id="admissions" className="relative py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>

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
            <span className="text-sm text-purple-300">Join Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Admissions <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Process</span>
          </h2>
          <p className="text-lg text-purple-200/70 max-w-2xl mx-auto">
            Begin your journey to excellence. Our streamlined admission process is designed to identify and nurture exceptional talent.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {process.map((item, index) => (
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
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-20 rounded-3xl blur-xl transition-opacity`}></div>
              
              {/* Card */}
              <div className="relative bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 h-full hover:border-purple-500/50 transition-all">
                {/* Step Number */}
                <div className="absolute top-6 right-6 text-6xl opacity-10 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  {item.step}
                </div>

                {/* Icon */}
                <div className="relative mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.color} blur-xl opacity-50 rounded-xl`}></div>
                  <div className={`relative bg-gradient-to-r ${item.color} p-3 rounded-xl inline-block`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl text-white mb-3">{item.title}</h3>
                <p className="text-sm text-purple-200/70">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Requirements & Deadlines */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Requirements */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-3xl blur-xl"></div>
            <div className="relative bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-3 rounded-xl">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl text-white">Application Requirements</h3>
              </div>
              <div className="space-y-3">
                {requirements.map((requirement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    className="flex items-start gap-3 p-3 rounded-xl bg-purple-500/5 hover:bg-purple-500/10 transition-colors"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mt-0.5">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-purple-200/80">{requirement}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Deadlines */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-3xl blur-xl"></div>
            <div className="relative bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-3 rounded-xl">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl text-white">Important Deadlines</h3>
              </div>
              <div className="space-y-4">
                {deadlines.map((deadline, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20 hover:border-purple-500/40 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-lg text-white">{deadline.title}</h4>
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          deadline.status === 'Open'
                            ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                            : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        }`}
                      >
                        {deadline.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-purple-200/70">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{deadline.date}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-gradient-to-r from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 md:p-12">
            <div className="text-center">
              <h3 className="text-3xl text-white mb-4">Ready to Begin Your Journey?</h3>
              <p className="text-purple-200/70 max-w-2xl mx-auto mb-8">
                Take the first step towards a transformative educational experience. Our admissions team is here to guide you through every step of the process.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="relative px-8 py-4 rounded-xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute inset-0 shadow-xl shadow-purple-500/50 group-hover:shadow-purple-500/80 transition-all"></div>
                  <span className="relative text-white flex items-center gap-2">
                    <UserPlus className="w-5 h-5" />
                    Apply Now
                  </span>
                </button>
                <button className="relative px-8 py-4 rounded-xl overflow-hidden group border border-purple-500/30 hover:border-purple-500/60 transition-all">
                  <div className="absolute inset-0 bg-purple-500/5 group-hover:bg-purple-500/10 transition-all"></div>
                  <span className="relative text-purple-300 group-hover:text-purple-200 flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Download Prospectus
                  </span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
