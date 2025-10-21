import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Calendar, 
  AlertTriangle,
  CheckCircle,
  Award,
  BookOpen,
  Clock,
  User,
  GraduationCap
} from 'lucide-react';

export default function ReRegistrationForm() {
  const [formData, setFormData] = useState({
    academicYear: 2024,
    yearNumber: 2,
    progressReport: '',
    justification: ''
  });

  const needsJustification = formData.yearNumber >= 4;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (needsJustification && !formData.justification) {
      alert('Justification is required for years 4-6');
      return;
    }
    alert('Re-registration submitted!');
  };

  const getYearStatus = (year) => {
    if (year <= 3) return { status: 'automatic', color: 'text-green-400', icon: CheckCircle };
    if (year <= 6) return { status: 'approval', color: 'text-yellow-400', icon: AlertTriangle };
    return { status: 'blocked', color: 'text-red-400', icon: AlertTriangle };
  };

  const yearStatus = getYearStatus(formData.yearNumber);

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
            Annual Re-registration (Réinscription)
          </h2>
          <p className="text-white/80 text-lg">
            Submit your annual re-registration for the upcoming academic year
          </p>
        </motion.div>

        {/* Business Rules Alert */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 p-6 rounded-xl border backdrop-blur-md bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
        >
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-lg mb-3">Business Rules</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>Years 1-3: Automatic approval by director</span>
                </div>
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-400" />
                  <span>Years 4-6: Requires justification and admin approval</span>
                </div>
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  <span>After 6 years: Cannot re-register</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Registration Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20"
        >
          <div className="flex items-center space-x-3 mb-6">
            <GraduationCap className="w-6 h-6 text-white" />
            <h3 className="text-2xl font-semibold text-white">Re-registration Form</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Academic Year *</label>
                <input
                  type="number"
                  value={formData.academicYear}
                  onChange={(e) => setFormData({...formData, academicYear: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter academic year"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Year Number (1-6) *</label>
                <select
                  value={formData.yearNumber}
                  onChange={(e) => setFormData({...formData, yearNumber: parseInt(e.target.value)})}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {[1,2,3,4,5,6].map(y => (
                    <option key={y} value={y} className="bg-slate-800">
                      Year {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Year Status Indicator */}
            <div className={`p-4 rounded-lg border ${yearStatus.status === 'automatic' ? 'bg-green-500/20 border-green-500/30' : yearStatus.status === 'approval' ? 'bg-yellow-500/20 border-yellow-500/30' : 'bg-red-500/20 border-red-500/30'}`}>
              <div className="flex items-center space-x-2">
                <yearStatus.icon className={`w-5 h-5 ${yearStatus.color}`} />
                <span className={`font-medium ${yearStatus.color}`}>
                  {yearStatus.status === 'automatic' ? 'Automatic Approval' : 
                   yearStatus.status === 'approval' ? 'Requires Admin Approval' : 
                   'Registration Blocked'}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Progress Report *</label>
              <textarea
                rows="6"
                value={formData.progressReport}
                onChange={(e) => setFormData({...formData, progressReport: e.target.value})}
                placeholder="Describe your progress this year"
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            {needsJustification && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Justification for Year {formData.yearNumber} *
                </label>
                <textarea
                  rows="4"
                  value={formData.justification}
                  onChange={(e) => setFormData({...formData, justification: e.target.value})}
                  placeholder="Provide detailed justification for continuing beyond year 3"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </motion.div>
            )}

            <div className="flex items-center justify-between pt-6">
              <div className="flex items-center space-x-2 text-white/60 text-sm">
                <FileText className="w-4 h-4" />
                <span>All fields are required for submission</span>
              </div>
              
              <button
                type="submit"
                disabled={formData.yearNumber > 6}
                className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                  formData.yearNumber > 6
                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                Submit Re-registration
              </button>
            </div>
          </form>
        </motion.div>

        {/* Year Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Years 1-3</h3>
            <p className="text-white/80 text-sm">Automatic approval by director</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <AlertTriangle className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Years 4-6</h3>
            <p className="text-white/80 text-sm">Requires justification and admin approval</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <AlertTriangle className="w-8 h-8 text-red-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">After 6 Years</h3>
            <p className="text-white/80 text-sm">Cannot re-register</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}