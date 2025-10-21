import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  User, 
  BookOpen, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  FileText,
  Upload,
  Bell,
  Settings,
  LogOut,
  Plus,
  Eye,
  Download,
  Star,
  Award,
  Target,
  Zap,
  Sun,
  Moon,
  ArrowRight,
  Sparkles,
  Timer,
  AlertTriangle,
  CheckCircle2,
  FileCheck,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  BarChart3,
  Shield,
  Globe
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import { Progress, CircularProgress } from '../components/ui/Progress';
import Button from '../components/ui/Button';
import { cn, formatDate, getInitials } from '../lib/utils';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [stats, setStats] = useState({
    registrationStatus: 'Approved',
    publications: 3,
    conferences: 2,
    trainingHours: 120,
    defenseStatus: 'Not Requested',
    totalProgress: 85
  });

  const [recentActivity, setRecentActivity] = useState([
    { 
      id: 1,
      date: '2024-10-15', 
      action: 'Registration Approved', 
      status: 'approved',
      icon: 'CheckCircle',
      description: 'Your registration has been approved by the academic committee',
      timeAgo: '2 hours ago'
    },
    { 
      id: 2,
      date: '2024-10-10', 
      action: 'Document Verified', 
      status: 'approved',
      icon: 'FileText',
      description: 'All required documents have been verified',
      timeAgo: '5 days ago'
    },
    { 
      id: 3,
      date: '2024-10-05', 
      action: 'Publication Added', 
      status: 'completed',
      icon: 'BookOpen',
      description: 'New publication "Advanced Research Methods" added to your profile',
      timeAgo: '1 week ago'
    },
    { 
      id: 4,
      date: '2024-10-01', 
      action: 'Conference Registration', 
      status: 'pending',
      icon: 'Calendar',
      description: 'Registration for International Conference pending approval',
      timeAgo: '2 weeks ago'
    },
  ]);

  const [upcomingDeadlines, setUpcomingDeadlines] = useState([
    {
      id: 1,
      title: 'Thesis Proposal Submission',
      date: '2024-11-15',
      daysLeft: 26,
      priority: 'high',
      description: 'Submit your detailed thesis proposal'
    },
    {
      id: 2,
      title: 'Mid-term Progress Report',
      date: '2024-12-01',
      daysLeft: 42,
      priority: 'medium',
      description: 'Submit your mid-term progress report'
    },
    {
      id: 3,
      title: 'Annual Review Meeting',
      date: '2024-12-20',
      daysLeft: 61,
      priority: 'low',
      description: 'Annual review with your supervisor'
    }
  ]);

  const [progressData] = useState([
    { month: 'Jan', progress: 20 },
    { month: 'Feb', progress: 35 },
    { month: 'Mar', progress: 45 },
    { month: 'Apr', progress: 60 },
    { month: 'May', progress: 70 },
    { month: 'Jun', progress: 85 },
  ]);

  const [publicationData] = useState([
    { name: 'Published', value: 3, color: '#10b981', icon: 'CheckCircle2' },
    { name: 'Under Review', value: 1, color: '#f59e0b', icon: 'Clock' },
    { name: 'Draft', value: 2, color: '#6b7280', icon: 'FileText' },
  ]);

  const [conferenceData] = useState([
    { name: 'Jan', conferences: 1 },
    { name: 'Feb', conferences: 0 },
    { name: 'Mar', conferences: 1 },
    { name: 'Apr', conferences: 0 },
    { name: 'May', conferences: 0 },
    { name: 'Jun', conferences: 0 },
  ]);

  // Refs for scroll animations
  const statsRef = useRef(null);
  const chartsRef = useRef(null);
  const actionsRef = useRef(null);
  const timelineRef = useRef(null);

  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const isChartsInView = useInView(chartsRef, { once: true, margin: "-100px" });
  const isActionsInView = useInView(actionsRef, { once: true, margin: "-100px" });
  const isTimelineInView = useInView(timelineRef, { once: true, margin: "-100px" });

  useEffect(() => {
    // Mock API call - replace with actual API
    // fetch('/api/student/dashboard').then(...)
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const statCards = [
    {
      title: 'Registration Status',
      value: stats.registrationStatus,
      icon: CheckCircle,
      gradient: 'from-emerald-500 via-emerald-600 to-teal-600',
      glowColor: 'shadow-[0_0_30px_rgba(16,185,129,0.5)]',
      progress: 100,
      description: 'Active registration',
      route: '/student/registration'
    },
    {
      title: 'Publications',
      value: stats.publications,
      icon: BookOpen,
      gradient: 'from-blue-500 via-blue-600 to-cyan-600',
      glowColor: 'shadow-[0_0_30px_rgba(59,130,246,0.5)]',
      progress: (stats.publications / 3) * 100,
      description: stats.publications >= 3 ? 'Requirement met' : `${3 - stats.publications} more needed`,
      total: 3,
      route: '/student/publications'
    },
    {
      title: 'Conferences',
      value: stats.conferences,
      icon: Calendar,
      gradient: 'from-purple-500 via-purple-600 to-pink-600',
      glowColor: 'shadow-[0_0_30px_rgba(147,51,234,0.5)]',
      progress: (stats.conferences / 2) * 100,
      description: stats.conferences >= 2 ? 'Requirement met' : `${2 - stats.conferences} more needed`,
      total: 2,
      route: '/student/conferences'
    },
    {
      title: 'Training Hours',
      value: stats.trainingHours,
      icon: Clock,
      gradient: 'from-orange-500 via-orange-600 to-amber-600',
      glowColor: 'shadow-[0_0_30px_rgba(249,115,22,0.5)]',
      progress: (stats.trainingHours / 100) * 100,
      description: stats.trainingHours >= 100 ? 'Requirement met' : `${100 - stats.trainingHours} hours needed`,
      total: 100,
      route: '/student/training'
    }
  ];

  const quickActions = [
    {
      title: 'Submit Re-registration',
      description: 'Submit your re-registration form',
      icon: FileText,
      gradient: 'from-blue-500 via-blue-600 to-cyan-600',
      route: '/student/re-registration'
    },
    {
      title: 'Add Publication',
      description: 'Add a new publication to your profile',
      icon: BookOpen,
      gradient: 'from-emerald-500 via-emerald-600 to-teal-600',
      route: '/student/publications'
    },
    {
      title: 'Upload Document',
      description: 'Upload required documents',
      icon: Upload,
      gradient: 'from-purple-500 via-purple-600 to-pink-600',
      route: '/student/documents'
    },
    {
      title: 'Request Defense',
      description: 'Submit defense request',
      icon: Award,
      gradient: 'from-orange-500 via-orange-600 to-amber-600',
      route: '/student/defense'
    }
  ];

  const prerequisites = [
    { name: 'Publications', completed: stats.publications >= 3, current: stats.publications, required: 3 },
    { name: 'Conferences', completed: stats.conferences >= 2, current: stats.conferences, required: 2 },
    { name: 'Training Hours', completed: stats.trainingHours >= 100, current: stats.trainingHours, required: 100 },
  ];

  const allPrerequisitesMet = prerequisites.every(prereq => prereq.completed);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-500 bg-red-100 dark:bg-red-900/20';
      case 'medium': return 'text-orange-500 bg-orange-100 dark:bg-orange-900/20';
      case 'low': return 'text-green-500 bg-green-100 dark:bg-green-900/20';
      default: return 'text-gray-500 bg-gray-100 dark:bg-gray-900/20';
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
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-semibold">PhD Portal</span>
          </motion.div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/student/dashboard')}
              className="px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              Dashboard
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/student/profile')}
              className="px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              Profile
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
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
              Welcome back, {localStorage.getItem('username') || 'Student'}!
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Here's an overview of your PhD progress and recent activity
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
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(stat.route)}
                className={cn(
                  'relative overflow-hidden rounded-2xl p-6 cursor-pointer group',
                  'bg-gradient-to-br', stat.gradient,
                  'shadow-xl hover:shadow-2xl transition-all duration-300',
                  'before:absolute before:inset-0 before:bg-white/10 before:backdrop-blur-sm',
                  'hover:before:bg-white/20'
                )}
                style={{
                  boxShadow: `0 0 30px ${stat.glowColor.includes('emerald') ? 'rgba(16,185,129,0.3)' : 
                    stat.glowColor.includes('blue') ? 'rgba(59,130,246,0.3)' :
                    stat.glowColor.includes('purple') ? 'rgba(147,51,234,0.3)' :
                    'rgba(249,115,22,0.3)'}`
                }}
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
                    
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isStatsInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: 0.5 + (index * 0.1) }}
                    >
                      <CircularProgress 
                        value={stat.progress} 
                        size={60} 
                        strokeWidth={4}
                        className="text-white/30"
                        animated={true}
                      />
                    </motion.div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-white/80">
                      {stat.title}
                    </h3>
                    <div className="flex items-baseline space-x-2">
                      <motion.span 
                        className="text-2xl font-bold text-white"
                        initial={{ scale: 0 }}
                        animate={isStatsInView ? { scale: 1 } : { scale: 0 }}
                        transition={{ delay: 0.3 + (index * 0.1), type: "spring", stiffness: 200 }}
                      >
                        {typeof stat.value === 'number' ? stat.value : stat.value}
                      </motion.span>
                      {stat.total && (
                        <span className="text-sm text-white/60">/ {stat.total}</span>
                      )}
                    </div>
                    <p className="text-sm text-white/70">
                      {stat.description}
                    </p>
                    <Progress 
                      value={stat.progress} 
                      size="sm" 
                      className="mt-2"
                    />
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

          {/* Charts Section - Centered */}
          <motion.div
            ref={chartsRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isChartsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12"
          >
            {/* Progress Chart with Glow */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={isChartsInView ? { scale: 1, opacity: 1 } : { scale: 0.9, opacity: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5" />
                <CardHeader className="relative z-10">
                  <CardTitle className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <TrendingUp className="w-5 h-5" />
                    </motion.div>
                    <span>Progress Over Time</span>
                  </CardTitle>
                  <CardDescription className="text-blue-600/70 dark:text-blue-400/70">
                    Your academic progress throughout the semester
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={progressData}>
                      <defs>
                        <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip 
                        contentStyle={{
                          background: 'rgba(255, 255, 255, 0.95)',
                          border: 'none',
                          borderRadius: '12px',
                          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="progress" 
                        stroke="#3b82f6" 
                        fill="url(#progressGradient)"
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>

            {/* Publications Chart with 3D Effect */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={isChartsInView ? { scale: 1, opacity: 1 } : { scale: 0.9, opacity: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5" />
                <CardHeader className="relative z-10">
                  <CardTitle className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <BookOpen className="w-5 h-5" />
                    </motion.div>
                    <span>Publications Status</span>
                  </CardTitle>
                  <CardDescription className="text-green-600/70 dark:text-green-400/70">
                    Distribution of your publications by status
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={publicationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {publicationData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.color}
                            stroke={entry.color}
                            strokeWidth={2}
                          />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{
                          background: 'rgba(255, 255, 255, 0.95)',
                          border: 'none',
                          borderRadius: '12px',
                          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  {/* Animated Legend */}
                  <div className="flex justify-center space-x-4 mt-4">
                    {publicationData.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isChartsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ delay: 0.6 + (index * 0.1) }}
                        className="flex items-center space-x-2"
                      >
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{item.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Quick Actions - Centered */}
          <motion.div
            ref={actionsRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isActionsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.4 }}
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
                  Common tasks and shortcuts for your PhD journey
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={action.title}
                      initial={{ y: 20, opacity: 0, scale: 0.9 }}
                      animate={isActionsInView ? { y: 0, opacity: 1, scale: 1 } : { y: 20, opacity: 0, scale: 0.9 }}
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

          {/* Recent Activity Timeline - Centered */}
          <motion.div
            ref={timelineRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isTimelineInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.5 }}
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
                  Latest updates on your PhD journey
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-transparent" />
                  
                  <div className="space-y-6">
                    {recentActivity.map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={isTimelineInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="relative flex items-start space-x-4"
                      >
                        {/* Timeline dot */}
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={isTimelineInView ? { scale: 1 } : { scale: 0 }}
                          transition={{ delay: 0.2 + (index * 0.1) }}
                          className={cn(
                            'relative z-10 w-12 h-12 rounded-full flex items-center justify-center',
                            activity.status === 'approved' ? 'bg-green-100 text-green-600 dark:bg-green-900/20' :
                            activity.status === 'completed' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/20' :
                            'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20'
                          )}
                        >
                          {activity.icon === 'CheckCircle' && <CheckCircle className="w-5 h-5" />}
                          {activity.icon === 'FileText' && <FileText className="w-5 h-5" />}
                          {activity.icon === 'BookOpen' && <BookOpen className="w-5 h-5" />}
                          {activity.icon === 'Calendar' && <Calendar className="w-5 h-5" />}
                          
                          {/* Pulsing ring */}
                          <motion.div
                            className="absolute inset-0 rounded-full border-2 border-current opacity-0"
                            animate={{ 
                              scale: [1, 1.5, 1],
                              opacity: [0, 0.5, 0]
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: Infinity,
                              delay: index * 0.5
                            }}
                          />
                        </motion.div>
                        
                        <div className="flex-1 min-w-0 pb-6">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {activity.action}
                            </p>
                            <StatusBadge status={activity.status} />
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                            {activity.description}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            {activity.timeAgo}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upcoming Deadlines - Centered */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center space-x-2 text-orange-600 dark:text-orange-400">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Timer className="w-5 h-5" />
                  </motion.div>
                  <span>Upcoming Deadlines</span>
                </CardTitle>
                <CardDescription className="text-orange-600/70 dark:text-orange-400/70">
                  Track your important deadlines and milestones
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="space-y-4">
                  {upcomingDeadlines.map((deadline, index) => (
                    <motion.div
                      key={deadline.id}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center justify-between p-4 rounded-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-white/20"
                    >
                      <div className="flex items-center space-x-4">
                        <motion.div
                          animate={deadline.priority === 'high' ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={cn(
                            'w-3 h-3 rounded-full',
                            deadline.priority === 'high' ? 'bg-red-500' :
                            deadline.priority === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                          )}
                        />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{deadline.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{deadline.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <span className={cn(
                            'px-2 py-1 rounded-full text-xs font-medium',
                            getPriorityColor(deadline.priority)
                          )}>
                            {deadline.daysLeft} days left
                          </span>
                          {deadline.priority === 'high' && (
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            >
                              <AlertTriangle className="w-4 h-4 text-red-500" />
                            </motion.div>
                          )}
                        </div>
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