import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  FileText, 
  CheckCircle,
  AlertCircle,
  Award,
  BookOpen,
  Users,
  GraduationCap
} from 'lucide-react';

export default function DefenseRequest() {
  const [formData, setFormData] = useState({
    thesisTitle: '',
    defenseDate: '',
    defenseTime: '',
    location: '',
    abstract: ''
  });

  const [prerequisites] = useState({
    publications: 3,
    conferences: 2,
    trainingHours: 100,
    currentPublications: 4,
    currentConferences: 2,
    currentTrainingHours: 120
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Defense request submitted!');
  };

  const isPrerequisitesMet = () => {
    return prerequisites.currentPublications >= prerequisites.publications &&
           prerequisites.currentConferences >= prerequisites.conferences &&
           prerequisites.currentTrainingHours >= prerequisites.trainingHours;
  };

  const getPrerequisiteStatus = (current, required) => {
    if (current >= required) return { status: 'met', color: 'text-green-400', icon: CheckCircle };
    return { status: 'pending', color: 'text-yellow-400', icon: AlertCircle };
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
              <a href="/student/defense" className="text-white/80 hover:text-white transition-colors">Defense</a>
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
            Defense Request (Soutenance)
          </h2>
          <p className="text-white/80 text-lg">
            Submit your thesis defense request and schedule your presentation
          </p>
        </motion.div>

        {/* Prerequisites Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mb-8 p-6 rounded-xl border backdrop-blur-md ${
            isPrerequisitesMet() 
              ? 'bg-green-500/20 text-green-300 border-green-500/30' 
              : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
          }`}
        >
          <div className="flex items-center space-x-3 mb-4">
            {isPrerequisitesMet() ? <CheckCircle className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
            <h3 className="font-semibold text-lg">
              {isPrerequisitesMet() ? 'All Prerequisites Met!' : 'Prerequisites Status'}
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-5 h-5" />
              <div>
                <p className="text-sm">Publications</p>
                <p className={`font-semibold ${getPrerequisiteStatus(prerequisites.currentPublications, prerequisites.publications).color}`}>
                  {prerequisites.currentPublications}/{prerequisites.publications}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5" />
              <div>
                <p className="text-sm">Conferences</p>
                <p className={`font-semibold ${getPrerequisiteStatus(prerequisites.currentConferences, prerequisites.conferences).color}`}>
                  {prerequisites.currentConferences}/{prerequisites.conferences}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5" />
              <div>
                <p className="text-sm">Training Hours</p>
                <p className={`font-semibold ${getPrerequisiteStatus(prerequisites.currentTrainingHours, prerequisites.trainingHours).color}`}>
                  {prerequisites.currentTrainingHours}/{prerequisites.trainingHours}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Defense Request Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20"
        >
          <div className="flex items-center space-x-3 mb-6">
            <GraduationCap className="w-6 h-6 text-white" />
            <h3 className="text-2xl font-semibold text-white">Defense Request Form</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Thesis Title *</label>
              <input
                type="text"
                value={formData.thesisTitle}
                onChange={(e) => setFormData({...formData, thesisTitle: e.target.value})}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your thesis title"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Defense Date *</label>
                <input
                  type="date"
                  value={formData.defenseDate}
                  onChange={(e) => setFormData({...formData, defenseDate: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Defense Time *</label>
                <input
                  type="time"
                  value={formData.defenseTime}
                  onChange={(e) => setFormData({...formData, defenseTime: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Location *</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter defense location"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Thesis Abstract *</label>
              <textarea
                value={formData.abstract}
                onChange={(e) => setFormData({...formData, abstract: e.target.value})}
                required
                rows="6"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Enter your thesis abstract (minimum 200 words)"
              />
            </div>

            <div className="flex items-center justify-between pt-6">
              <div className="flex items-center space-x-2 text-white/60 text-sm">
                <FileText className="w-4 h-4" />
                <span>All fields are required for submission</span>
              </div>
              
              <button
                type="submit"
                disabled={!isPrerequisitesMet()}
                className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                  isPrerequisitesMet()
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                }`}
              >
                Submit Defense Request
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}