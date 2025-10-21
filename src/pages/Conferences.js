import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  MapPin, 
  Presentation, 
  Globe, 
  Plus, 
  CheckCircle,
  AlertCircle,
  Award,
  FileText,
  Clock
} from 'lucide-react';

export default function Conferences() {
  const [conferences, setConferences] = useState([
    {id: 1, name: 'ICML 2023', location: 'Hawaii, USA', date: '2023-07-23', international: true, presentationTitle: 'Deep Learning for Medical Imaging'},
    {id: 2, name: 'NeurIPS 2023', location: 'New Orleans, USA', date: '2023-12-10', international: true, presentationTitle: 'Neural Networks in Healthcare'}
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({name: '', location: '', date: '', presentationTitle: '', international: false});
  
  const handleAdd = (e) => {
    e.preventDefault();
    setConferences([...conferences, {...formData, id: Date.now()}]);
    setFormData({name: '', location: '', date: '', presentationTitle: '', international: false});
    setShowForm(false);
  };

  const getStatusColor = () => {
    if (conferences.length >= 2) return 'bg-green-500/20 text-green-300 border-green-500/30';
    if (conferences.length === 1) return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
    return 'bg-red-500/20 text-red-300 border-red-500/30';
  };

  const getStatusIcon = () => {
    if (conferences.length >= 2) return <CheckCircle className="w-5 h-5" />;
    return <AlertCircle className="w-5 h-5" />;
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
              <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors">
                Profile
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Conferences
          </h2>
          <p className="text-white/80 text-lg">
            Track your conference presentations and meet the minimum requirements
          </p>
        </motion.div>

        {/* Status Alert */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mb-8 p-6 rounded-xl border backdrop-blur-md ${getStatusColor()}`}
        >
          <div className="flex items-center space-x-3">
            {getStatusIcon()}
    <div>
              <h3 className="font-semibold text-lg">
                {conferences.length >= 2 ? 'Requirement Met!' : 'Requirement Pending'}
              </h3>
              <p className="text-sm opacity-90">
                {conferences.length}/2 conferences. {conferences.length >= 2 ? 'Great job!' : `${2 - conferences.length} more needed.`}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add Conference Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Add Conference</h3>
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>{showForm ? 'Cancel' : 'Add Conference'}</span>
              </button>
            </div>

          {showForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAdd}
                className="space-y-4"
              >
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Conference Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter conference name"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Location *</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter location"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Date *</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Presentation Title *</label>
                  <input
                    type="text"
                    value={formData.presentationTitle}
                    onChange={(e) => setFormData({...formData, presentationTitle: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter presentation title"
                  />
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="international"
                    checked={formData.international}
                    onChange={(e) => setFormData({...formData, international: e.target.checked})}
                    className="w-4 h-4 text-blue-600 bg-white/10 border-white/20 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="international" className="text-white/80 text-sm">
                    International Conference
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors font-medium"
                >
                  Add Conference
                </button>
              </motion.form>
            )}
          </motion.div>

          {/* Conferences List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">My Conferences</h3>
              <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                {conferences.length} total
              </span>
            </div>

            <div className="space-y-4">
              {conferences.map((conf, index) => (
                <motion.div
                  key={conf.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="bg-white/5 hover:bg-white/10 rounded-lg p-4 border border-white/10 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-2">{conf.name}</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-white/80 text-sm">
                          <MapPin className="w-4 h-4" />
                          <span>{conf.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-white/80 text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{conf.date}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-white/80 text-sm">
                          <Presentation className="w-4 h-4" />
                          <span className="truncate">{conf.presentationTitle}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <span className={`px-2 py-1 rounded-full text-xs border ${
                        conf.international 
                          ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' 
                          : 'bg-green-500/20 text-green-300 border-green-500/30'
                      }`}>
                        {conf.international ? 'International' : 'National'}
                      </span>
                      {conf.international && (
                        <div className="flex items-center space-x-1 text-blue-300">
                          <Globe className="w-4 h-4" />
                          <span className="text-xs">Global</span>
                        </div>
          )}
        </div>
                  </div>
                </motion.div>
              ))}

              {conferences.length === 0 && (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-white/40 mx-auto mb-4" />
                  <p className="text-white/60">No conferences added yet</p>
                  <p className="text-white/40 text-sm">Add your first conference to get started</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}