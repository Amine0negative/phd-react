import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  Plus, 
  CheckCircle,
  AlertCircle,
  Award,
  BookOpen,
  Calendar,
  TrendingUp,
  Target
} from 'lucide-react';

export default function TrainingHours() {
  const [trainings, setTrainings] = useState([
    {id: 1, name: 'Research Methodology', hours: 40, date: '2023-03-15', type: 'Workshop'},
    {id: 2, name: 'Academic Writing', hours: 30, date: '2023-06-20', type: 'Course'},
    {id: 3, name: 'Data Analysis', hours: 50, date: '2023-09-10', type: 'Workshop'}
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({name: '', hours: '', date: '', type: 'Workshop'});
  
  const totalHours = trainings.reduce((sum, t) => sum + t.hours, 0);
  const requiredHours = 100;
  const progressPercentage = Math.min((totalHours / requiredHours) * 100, 100);
  
  const handleAdd = (e) => {
    e.preventDefault();
    setTrainings([...trainings, {...formData, id: Date.now(), hours: parseInt(formData.hours)}]);
    setFormData({name: '', hours: '', date: '', type: 'Workshop'});
    setShowForm(false);
  };

  const getStatusColor = () => {
    if (totalHours >= requiredHours) return 'bg-green-500/20 text-green-300 border-green-500/30';
    if (totalHours >= requiredHours * 0.8) return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
    return 'bg-red-500/20 text-red-300 border-red-500/30';
  };

  const getStatusIcon = () => {
    if (totalHours >= requiredHours) return <CheckCircle className="w-5 h-5" />;
    return <AlertCircle className="w-5 h-5" />;
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Workshop': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Course': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'Seminar': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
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
            Training Hours
          </h2>
          <p className="text-white/80 text-lg">
            Track your training progress and meet the minimum requirements
          </p>
        </motion.div>

        {/* Progress Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mb-8 p-6 rounded-xl border backdrop-blur-md ${getStatusColor()}`}
        >
          <div className="flex items-center space-x-3 mb-4">
            {getStatusIcon()}
            <h3 className="font-semibold text-lg">
              {totalHours >= requiredHours ? 'Requirement Met!' : 'Training Progress'}
            </h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm opacity-90">Total Hours</span>
              <span className="font-semibold">{totalHours}/{requiredHours} hours</span>
            </div>
            
            <div className="w-full bg-white/20 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full"
              />
            </div>
            
            <p className="text-sm opacity-90">
              {totalHours >= requiredHours 
                ? 'Great job! You have met the training requirement.' 
                : `${requiredHours - totalHours} more hours needed.`}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add Training Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Add Training</h3>
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>{showForm ? 'Cancel' : 'Add Training'}</span>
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
                  <label className="block text-white/80 text-sm font-medium mb-2">Training Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter training name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">Hours *</label>
                    <input
                      type="number"
                      value={formData.hours}
                      onChange={(e) => setFormData({...formData, hours: e.target.value})}
                      required
                      min="1"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Hours"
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
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Training Type *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Workshop">Workshop</option>
                    <option value="Course">Course</option>
                    <option value="Seminar">Seminar</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors font-medium"
                >
                  Add Training
                </button>
              </motion.form>
            )}
          </motion.div>

          {/* Training List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">My Trainings</h3>
              <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                {trainings.length} total
              </span>
            </div>

            <div className="space-y-4">
              {trainings.map((training, index) => (
                <motion.div
                  key={training.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="bg-white/5 hover:bg-white/10 rounded-lg p-4 border border-white/10 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-2">{training.name}</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-white/80 text-sm">
                          <Clock className="w-4 h-4" />
                          <span>{training.hours} hours</span>
                        </div>
                        <div className="flex items-center space-x-2 text-white/80 text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{training.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <span className={`px-2 py-1 rounded-full text-xs border ${getTypeColor(training.type)}`}>
                        {training.type}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}

              {trainings.length === 0 && (
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-white/40 mx-auto mb-4" />
                  <p className="text-white/60">No trainings added yet</p>
                  <p className="text-white/40 text-sm">Add your first training to get started</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Training Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <Target className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-white mb-2">{requiredHours}</h3>
            <p className="text-white/80">Required Hours</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-white mb-2">{totalHours}</h3>
            <p className="text-white/80">Completed Hours</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <BookOpen className="w-8 h-8 text-purple-400 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-white mb-2">{trainings.length}</h3>
            <p className="text-white/80">Total Trainings</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}