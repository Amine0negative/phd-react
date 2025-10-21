import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  FileCheck, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Eye,
  Calendar,
  Award,
  BarChart3,
  Activity,
  Bell
} from 'lucide-react';

export default function DirectorDashboard() {
  const [pending, setPending] = useState([
    {id: 1, student: 'John Doe', type: 'Registration', submittedAt: '2024-10-15', priority: 'High'},
    {id: 2, student: 'Jane Smith', type: 'Re-registration', submittedAt: '2024-10-16', priority: 'Medium'},
    {id: 3, student: 'Mike Johnson', type: 'Thesis Defense', submittedAt: '2024-10-14', priority: 'High'},
    {id: 4, student: 'Sarah Wilson', type: 'Progress Report', submittedAt: '2024-10-17', priority: 'Low'}
  ]);

  const [recentActivity] = useState([
    { id: 1, action: 'Approved registration for Alice Brown', time: '2 hours ago', type: 'approval' },
    { id: 2, action: 'Reviewed thesis defense for Bob Green', time: '4 hours ago', type: 'review' },
    { id: 3, action: 'Rejected incomplete submission from Carol White', time: '1 day ago', type: 'rejection' },
    { id: 4, action: 'Scheduled defense for David Lee', time: '2 days ago', type: 'scheduling' }
  ]);

  const [upcomingDeadlines] = useState([
    { id: 1, title: 'Thesis Defense - Alice Brown', date: '2024-10-25', type: 'defense' },
    { id: 2, title: 'Progress Report Deadline', date: '2024-10-30', type: 'report' },
    { id: 3, title: 'Registration Review - Bob Green', date: '2024-11-05', type: 'review' }
  ]);

  const stats = [
    { title: 'Pending Reviews', value: pending.length, icon: FileCheck, color: 'text-orange-500', bgColor: 'bg-orange-50', change: '+2' },
    { title: 'Active Students', value: 25, icon: Users, color: 'text-blue-500', bgColor: 'bg-blue-50', change: '+3' },
    { title: 'Approved This Month', value: 8, icon: CheckCircle, color: 'text-green-500', bgColor: 'bg-green-50', change: '+1' },
    { title: 'Average Review Time', value: '2.3 days', icon: Clock, color: 'text-purple-500', bgColor: 'bg-purple-50', change: '-0.5' }
  ];

  const quickActions = [
    { title: 'Review Submissions', description: 'Review pending student submissions', icon: FileCheck, href: '/director/review', color: 'bg-blue-500' },
    { title: 'Schedule Defense', description: 'Schedule thesis defense sessions', icon: Calendar, href: '/director/schedule', color: 'bg-green-500' },
    { title: 'Generate Reports', description: 'Create comprehensive reports', icon: BarChart3, href: '/director/reports', color: 'bg-purple-500' },
    { title: 'Manage Notifications', description: 'Configure system notifications', icon: Bell, href: '/director/notifications', color: 'bg-orange-500' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'approval': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'review': return <Eye className="w-4 h-4 text-blue-500" />;
      case 'rejection': return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'scheduling': return <Calendar className="w-4 h-4 text-purple-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getDeadlineColor = (type) => {
    switch (type) {
      case 'defense': return 'bg-red-50 border-red-200 text-red-800';
      case 'report': return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'review': return 'bg-green-50 border-green-200 text-green-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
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
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Director Dashboard
          </h2>
          <p className="text-white/80 text-lg">
            Manage and review PhD student submissions and progress
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                  <p className="text-green-400 text-sm mt-1">{stat.change} from last month</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Pending Reviews Table */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Pending Reviews</h3>
                <span className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-sm">
                  {pending.length} pending
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left text-white/80 py-3 px-4">Student</th>
                      <th className="text-left text-white/80 py-3 px-4">Type</th>
                      <th className="text-left text-white/80 py-3 px-4">Priority</th>
                      <th className="text-left text-white/80 py-3 px-4">Submitted</th>
                      <th className="text-left text-white/80 py-3 px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pending.map((item, index) => (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 * index }}
                        className="border-b border-white/10 hover:bg-white/5 transition-colors"
                      >
                        <td className="py-4 px-4 text-white">{item.student}</td>
                        <td className="py-4 px-4">
                          <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full text-sm">
                            {item.type}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-sm border ${getPriorityColor(item.priority)}`}>
                            {item.priority}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-white/80">{item.submittedAt}</td>
                        <td className="py-4 px-4">
                          <button
                            onClick={() => window.location.href='/director/review'}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors text-sm"
                          >
                            Review
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="space-y-6"
          >
            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <motion.a
                    key={action.title}
                    href={action.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors group"
                  >
                    <div className={`p-2 rounded-lg ${action.color} mr-3`}>
                      <action.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{action.title}</p>
                      <p className="text-white/60 text-xs">{action.description}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    className="flex items-start space-x-3"
                  >
                    <div className="flex-shrink-0 mt-1">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm">{activity.action}</p>
                      <p className="text-white/60 text-xs">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Upcoming Deadlines</h3>
              <div className="space-y-3">
                {upcomingDeadlines.map((deadline, index) => (
                  <motion.div
                    key={deadline.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    className={`p-3 rounded-lg border ${getDeadlineColor(deadline.type)}`}
                  >
                    <p className="font-medium text-sm">{deadline.title}</p>
                    <p className="text-xs opacity-80">{deadline.date}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}