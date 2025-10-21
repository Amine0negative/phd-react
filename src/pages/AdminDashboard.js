import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  UserCheck, 
  Clock, 
  GraduationCap,
  Settings,
  BarChart3,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Star,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  LogOut,
  Plus,
  Eye,
  Download,
  Calendar,
  Award,
  BookOpen,
  Shield,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { cn } from '../lib/utils';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  
  const [stats, setStats] = useState({
    totalStudents: 150,
    activeRegistrations: 45,
    pendingApprovals: 12,
    defensesThisMonth: 5,
    totalPublications: 89,
    completedDefenses: 23,
    activeDirectors: 8,
    systemUptime: 99.9
  });

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, action: 'New Student Registration', user: 'John Doe', time: '2 hours ago', status: 'pending', icon: Users },
    { id: 2, action: 'Publication Approved', user: 'Sarah Wilson', time: '4 hours ago', status: 'approved', icon: BookOpen },
    { id: 3, action: 'Defense Scheduled', user: 'Mike Johnson', time: '1 day ago', status: 'scheduled', icon: GraduationCap },
    { id: 4, action: 'Document Verified', user: 'Emily Chen', time: '2 days ago', status: 'verified', icon: Shield },
  ]);

  const [upcomingEvents, setUpcomingEvents] = useState([
    {
      id: 1,
      title: 'PhD Defense - AI Research',
      date: '2024-11-15',
      time: '10:00 AM',
      student: 'John Doe',
      supervisor: 'Dr. Jane Smith',
      status: 'confirmed'
    },
    {
      id: 2,
      title: 'Thesis Committee Meeting',
      date: '2024-11-20',
      time: '2:00 PM',
      student: 'Sarah Wilson',
      supervisor: 'Dr. Robert Brown',
      status: 'pending'
    },
    {
      id: 3,
      title: 'Annual Review Meeting',
      date: '2024-11-25',
      time: '3:30 PM',
      student: 'Mike Johnson',
      supervisor: 'Dr. Lisa Davis',
      status: 'confirmed'
    }
  ]);

  // Refs for scroll animations
  const statsRef = useRef(null);
  const activityRef = useRef(null);
  const eventsRef = useRef(null);

  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const isActivityInView = useInView(activityRef, { once: true, margin: "-100px" });
  const isEventsInView = useInView(eventsRef, { once: true, margin: "-100px" });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: Users,
      gradient: 'from-blue-500 via-blue-600 to-cyan-600',
      description: 'Registered PhD students',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Active Registrations',
      value: stats.activeRegistrations,
      icon: UserCheck,
      gradient: 'from-green-500 via-green-600 to-emerald-600',
      description: 'Currently active',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Pending Approvals',
      value: stats.pendingApprovals,
      icon: Clock,
      gradient: 'from-orange-500 via-orange-600 to-amber-600',
      description: 'Awaiting review',
      change: '-3%',
      changeType: 'negative'
    },
    {
      title: 'Defenses This Month',
      value: stats.defensesThisMonth,
      icon: GraduationCap,
      gradient: 'from-purple-500 via-purple-600 to-pink-600',
      description: 'Scheduled defenses',
      change: '+2',
      changeType: 'positive'
    }
  ];

  const quickActions = [
    {
      title: 'Manage Users',
      description: 'View and manage all users',
      icon: Users,
      gradient: 'from-blue-500 via-blue-600 to-cyan-600',
      route: '/admin/users'
    },
    {
      title: 'Create Campaign',
      description: 'Launch new campaigns',
      icon: Plus,
      gradient: 'from-green-500 via-green-600 to-emerald-600',
      route: '/admin/campaigns'
    },
    {
      title: 'Generate Report',
      description: 'Create detailed reports',
      icon: BarChart3,
      gradient: 'from-purple-500 via-purple-600 to-pink-600',
      route: '/admin/reports'
    },
    {
      title: 'System Settings',
      description: 'Configure system settings',
      icon: Settings,
      gradient: 'from-orange-500 via-orange-600 to-amber-600',
      route: '/admin/settings'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'pending': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'scheduled': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'verified': return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20';
      case 'confirmed': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return CheckCircle;
      case 'pending': return Clock;
      case 'scheduled': return Calendar;
      case 'verified': return Shield;
      case 'confirmed': return CheckCircle;
      default: return Clock;
    }
  };

  return (
    <div className={cn('min-h-screen transition-colors duration-300 relative overflow-hidden', darkMode ? 'dark bg-gray-900' : 'bg-gray-50')}>
      {/* Animated Background - Login Page Style */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        
        {/* Floating particles - Login Page Style */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-500/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Dark Mode Toggle - Login Page Style */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-200"
      >
        {darkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-blue-500" />}
      </motion.button>

      {/* Navigation - Login Page Style */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="fixed top-4 left-4 z-50"
      >
        <div className="flex items-center space-x-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-semibold">Admin Portal</span>
          </motion.div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/admin/dashboard')}
              className="px-3 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white"
            >
              Dashboard
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/admin/users')}
              className="px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              Users
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/admin/campaigns')}
              className="px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              Campaigns
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/admin/reports')}
              className="px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              Reports
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')}
              className="px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              <LogOut className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Main Content - Centered like Login Page */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl">
          {/* Header - Login Page Style */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-12"
          >
            <motion.h1 
              className="text-5xl font-bold mb-4"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                background: 'linear-gradient(90deg, #3b82f6, #06b6d4, #8b5cf6, #3b82f6)',
                backgroundSize: '300% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Admin Dashboard
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Manage your PhD tracking system and monitor all activities
            </motion.p>
          </motion.div>

          {/* Stats Grid - Centered */}
          <motion.div 
            ref={statsRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isStatsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {statCards.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ y: 20, opacity: 0, scale: 0.9 }}
                animate={isStatsInView ? { y: 0, opacity: 1, scale: 1 } : { y: 20, opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={cn(
                  'relative overflow-hidden rounded-2xl p-6 cursor-pointer group',
                  'bg-gradient-to-br', stat.gradient,
                  'shadow-xl hover:shadow-2xl transition-all duration-300',
                  'before:absolute before:inset-0 before:bg-white/10 before:backdrop-blur-sm',
                  'hover:before:bg-white/20'
                )}
              >
                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Floating particles */}
                <div className="absolute top-4 right-4">
                  <motion.div
                    animate={{ 
                      rotate: 360,
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2, repeat: Infinity }
                    }}
                    className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center"
                  >
                    <Sparkles className="w-3 h-3 text-white" />
                  </motion.div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <motion.div 
                      className="p-3 rounded-xl bg-white/20 backdrop-blur-sm"
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <stat.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    
                    <div className="text-right">
                      <motion.span 
                        className={cn(
                          'text-sm font-medium',
                          stat.changeType === 'positive' ? 'text-green-300' : 'text-red-300'
                        )}
                        initial={{ scale: 0 }}
                        animate={isStatsInView ? { scale: 1 } : { scale: 0 }}
                        transition={{ delay: 0.3 + (index * 0.1), type: "spring", stiffness: 200 }}
                      >
                        {stat.change}
                      </motion.span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-white/80">
                      {stat.title}
                    </h3>
                    <motion.span 
                      className="text-2xl font-bold text-white"
                      initial={{ scale: 0 }}
                      animate={isStatsInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: 0.3 + (index * 0.1), type: "spring", stiffness: 200 }}
                    >
                      {stat.value}
                    </motion.span>
                    <p className="text-sm text-white/70">
                      {stat.description}
                    </p>
                  </div>
                </div>

                {/* Hover arrow */}
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  whileHover={{ x: 0, opacity: 1 }}
                  className="absolute bottom-4 right-4"
                >
                  <ArrowRight className="w-4 h-4 text-white/60" />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Quick Actions - Centered */}
          <motion.div
            ref={activityRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isActivityInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-500/5 to-blue-500/5" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Zap className="w-5 h-5" />
                  </motion.div>
                  <span>Quick Actions</span>
                </CardTitle>
                <CardDescription className="text-blue-600/70 dark:text-blue-400/70">
                  Common administrative tasks and shortcuts
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={action.title}
                      initial={{ y: 20, opacity: 0, scale: 0.9 }}
                      animate={isActivityInView ? { y: 0, opacity: 1, scale: 1 } : { y: 20, opacity: 0, scale: 0.9 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate(action.route)}
                      className={cn(
                        'relative overflow-hidden rounded-xl p-6 cursor-pointer group',
                        'bg-gradient-to-br', action.gradient,
                        'shadow-lg hover:shadow-2xl transition-all duration-300',
                        'before:absolute before:inset-0 before:bg-white/10 before:backdrop-blur-sm',
                        'hover:before:bg-white/20'
                      )}
                    >
                      {/* Ripple effect */}
                      <motion.div
                        className="absolute inset-0 bg-white/20 rounded-xl"
                        initial={{ scale: 0, opacity: 0 }}
                        whileTap={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      
                      <div className="relative z-10">
                        <div className="flex items-center space-x-3 mb-3">
                          <motion.div 
                            className="p-2 rounded-lg bg-white/20 backdrop-blur-sm"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                          >
                            <action.icon className="w-5 h-5 text-white" />
                          </motion.div>
                          <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            whileHover={{ x: 0, opacity: 1 }}
                            className="ml-auto"
                          >
                            <ArrowRight className="w-4 h-4 text-white/60" />
                          </motion.div>
                        </div>
                        
                        <h3 className="font-medium text-white mb-1 group-hover:text-white/90 transition-colors">
                          {action.title}
                        </h3>
                        <p className="text-sm text-white/70 group-hover:text-white/80 transition-colors">
                          {action.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity - Centered */}
          <motion.div
            ref={activityRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isActivityInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center space-x-2 text-purple-600 dark:text-purple-400">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Clock className="w-5 h-5" />
                  </motion.div>
                  <span>Recent Activity</span>
                </CardTitle>
                <CardDescription className="text-purple-600/70 dark:text-purple-400/70">
                  Latest system activities and user actions
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => {
                    const StatusIcon = getStatusIcon(activity.status);
                    return (
                      <motion.div
                        key={activity.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={isActivityInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-center space-x-4 p-4 rounded-lg hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                          className="p-2 rounded-full bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400"
                        >
                          <activity.icon className="w-4 h-4" />
                        </motion.div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.action}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activity.user} • {activity.time}
                          </p>
                        </div>
                        <Badge className={getStatusColor(activity.status)}>
                          {activity.status}
                        </Badge>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upcoming Events - Centered */}
          <motion.div
            ref={eventsRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isEventsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center space-x-2 text-orange-600 dark:text-orange-400">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Calendar className="w-5 h-5" />
                  </motion.div>
                  <span>Upcoming Events</span>
                </CardTitle>
                <CardDescription className="text-orange-600/70 dark:text-orange-400/70">
                  Scheduled defenses and important meetings
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ x: 20, opacity: 0 }}
                      animate={isEventsInView ? { x: 0, opacity: 1 } : { x: 20, opacity: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center justify-between p-4 rounded-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-white/20"
                    >
                      <div className="flex items-center space-x-4">
                        <motion.div
                          animate={event.status === 'confirmed' ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={cn(
                            'w-3 h-3 rounded-full',
                            event.status === 'confirmed' ? 'bg-green-500' : 'bg-yellow-500'
                          )}
                        />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{event.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {event.student} • {event.supervisor}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            {event.date} at {event.time}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(event.status)}>
                          {event.status}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}