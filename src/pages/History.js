import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Info, 
  Clock, 
  Award,
  Calendar,
  FileText,
  User
} from 'lucide-react';

export default function History() {
  const timeline = [
    {date: '2024-10-15', event: 'Registration Approved', status: 'success', details: 'Director approved your PhD registration', icon: CheckCircle},
    {date: '2024-10-10', event: 'Registration Submitted', status: 'info', details: 'You submitted your registration application', icon: FileText},
    {date: '2024-10-05', event: 'Document Uploaded', status: 'info', details: 'Uploaded diploma and transcript', icon: FileText},
    {date: '2024-09-01', event: 'Account Created', status: 'info', details: 'Your account was created', icon: User}
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-green-400';
      case 'info': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusBgColor = (status) => {
    switch (status) {
      case 'success': return 'bg-green-500/20 border-green-500/30';
      case 'info': return 'bg-blue-500/20 border-blue-500/30';
      default: return 'bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Award className="w-8 h-8 text-white mr-3" />
              <h1 className="text-xl font-bold text-white">PhD Tracking Portal</h1>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/student/dashboard" className="text-white/80 hover:text-white transition-colors">Dashboard</a>
              <a href="/student/history" className="text-white/80 hover:text-white transition-colors">History</a>
              <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors">
                Profile
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            My Timeline
          </h2>
          <p className="text-white/80 text-lg">
            Track your PhD journey and important milestones
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20"
        >
          <div className="space-y-6">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
                className="flex items-start space-x-6"
              >
                {/* Timeline Icon */}
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${getStatusBgColor(item.status)}`}>
                    <item.icon className={`w-6 h-6 ${getStatusColor(item.status)}`} />
                  </div>
                </div>

                {/* Timeline Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-white">{item.event}</h3>
                    <span className="text-white/60 text-sm">{item.date}</span>
                  </div>
                  <p className="text-white/80 leading-relaxed">{item.details}</p>
                </div>

                {/* Timeline Line */}
                {idx < timeline.length - 1 && (
                  <div className="absolute left-6 top-12 w-0.5 h-16 bg-white/20"></div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <Calendar className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-white mb-2">{timeline.length}</h3>
            <p className="text-white/80">Total Events</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-white mb-2">
              {timeline.filter(item => item.status === 'success').length}
            </h3>
            <p className="text-white/80">Completed</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <Clock className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-white mb-2">
              {timeline.filter(item => item.status === 'info').length}
            </h3>
            <p className="text-white/80">In Progress</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}