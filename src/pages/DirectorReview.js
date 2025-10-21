import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  FileText, 
  Calendar, 
  CheckCircle,
  XCircle,
  MessageSquare,
  Award,
  BookOpen,
  Clock,
  AlertCircle
} from 'lucide-react';

export default function DirectorReview() {
  const [application, setApplication] = useState({
    student: 'John Doe', 
    type: 'Registration', 
    thesisTopic: 'AI in Healthcare', 
    thesisSubject: 'Exploring machine learning applications in medical diagnosis and treatment optimization for improved patient outcomes.',
    submittedAt: '2024-10-15',
    studentId: 'PHD-2024-001',
    supervisor: 'Dr. Sarah Johnson',
    department: 'Computer Science'
  });
  
  const [comments, setComments] = useState('');
  const [reviewStatus, setReviewStatus] = useState('pending');
  
  const handleApprove = () => {
    setReviewStatus('approved');
    alert('Application approved!');
  };
  
  const handleReject = () => {
    if (!comments.trim()) {
      alert('Please provide comments for rejection');
      return;
    }
    setReviewStatus('rejected');
    alert('Application rejected');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'rejected': return 'bg-red-500/20 text-red-300 border-red-500/30';
      default: return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5" />;
      case 'rejected': return <XCircle className="w-5 h-5" />;
      default: return <Clock className="w-5 h-5" />;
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
              <h1 className="text-xl font-bold text-white">PhD Tracking Portal - Director</h1>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/director/dashboard" className="text-white/80 hover:text-white transition-colors">Dashboard</a>
              <a href="/director/review" className="text-white/80 hover:text-white transition-colors">Review</a>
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
            Review Application
          </h2>
          <p className="text-white/80 text-lg">
            Review and evaluate student applications for PhD program
          </p>
        </motion.div>

        {/* Application Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mb-8 p-6 rounded-xl border backdrop-blur-md ${getStatusColor(reviewStatus)}`}
        >
          <div className="flex items-center space-x-3">
            {getStatusIcon(reviewStatus)}
            <div>
              <h3 className="font-semibold text-lg">
                {reviewStatus === 'approved' ? 'Application Approved' : 
                 reviewStatus === 'rejected' ? 'Application Rejected' : 'Under Review'}
              </h3>
              <p className="text-sm opacity-90">
                {reviewStatus === 'approved' ? 'This application has been approved for the PhD program' :
                 reviewStatus === 'rejected' ? 'This application has been rejected' :
                 'Application is currently under review by the director'}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Application Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Student Information */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <User className="w-6 h-6 text-white" />
                <h3 className="text-xl font-semibold text-white">Student Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Student Name</label>
                  <p className="text-white font-semibold">{application.student}</p>
                </div>
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Student ID</label>
                  <p className="text-white font-semibold">{application.studentId}</p>
                </div>
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Application Type</label>
                  <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                    {application.type}
                  </span>
                </div>
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Submitted Date</label>
                  <p className="text-white">{application.submittedAt}</p>
                </div>
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Supervisor</label>
                  <p className="text-white">{application.supervisor}</p>
                </div>
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Department</label>
                  <p className="text-white">{application.department}</p>
                </div>
              </div>
            </div>

            {/* Thesis Information */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <BookOpen className="w-6 h-6 text-white" />
                <h3 className="text-xl font-semibold text-white">Thesis Information</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Thesis Topic</label>
                  <p className="text-white font-semibold text-lg">{application.thesisTopic}</p>
                </div>
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">Thesis Subject</label>
                  <p className="text-white/80 leading-relaxed">{application.thesisSubject}</p>
                </div>
              </div>
            </div>

            {/* Review Actions */}
            {reviewStatus === 'pending' && (
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <div className="flex items-center space-x-3 mb-6">
                  <MessageSquare className="w-6 h-6 text-white" />
                  <h3 className="text-xl font-semibold text-white">Review Comments</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/60 text-sm font-medium mb-2">Comments</label>
                    <textarea
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      rows="4"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      placeholder="Enter your review comments..."
                    />
                  </div>
                  
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex items-center space-x-2 text-white/60 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>Comments are required for rejection</span>
                    </div>
                    
                    <div className="flex space-x-4">
                      <button
                        onClick={handleReject}
                        className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-colors font-medium"
                      >
                        Reject Application
                      </button>
                      <button
                        onClick={handleApprove}
                        className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors font-medium"
                      >
                        Approve Application
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Review Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="space-y-6"
          >
            {/* Review Status */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Review Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/80 text-sm">Application Status</span>
                  <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(reviewStatus)}`}>
                    {reviewStatus.charAt(0).toUpperCase() + reviewStatus.slice(1)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80 text-sm">Review Date</span>
                  <span className="text-white text-sm">Today</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80 text-sm">Reviewer</span>
                  <span className="text-white text-sm">Director</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 px-4 py-3 rounded-lg transition-colors text-sm">
                  View Student Profile
                </button>
                <button className="w-full bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 px-4 py-3 rounded-lg transition-colors text-sm">
                  Download Documents
                </button>
                <button className="w-full bg-green-500/20 hover:bg-green-500/30 text-green-300 px-4 py-3 rounded-lg transition-colors text-sm">
                  Contact Student
                </button>
              </div>
            </div>

            {/* Review History */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Review History</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                  <div>
                    <p className="text-white text-sm">Application submitted</p>
                    <p className="text-white/60 text-xs">{application.submittedAt}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                  <div>
                    <p className="text-white text-sm">Under review</p>
                    <p className="text-white/60 text-xs">Today</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}