import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  Building, 
  Calendar,
  Edit3,
  Save,
  Camera,
  Shield,
  Award,
  BookOpen,
  Clock,
  CheckCircle,
  AlertCircle,
  Star,
  Sparkles,
  ArrowLeft,
  Settings,
  Bell,
  Sun,
  Moon,
  LogOut,
  ArrowRight,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { cn, formatDate, getInitials } from '../lib/utils';

export default function StudentProfile() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [profile, setProfile] = useState({
    fullName: 'John Doe',
    email: 'john.doe@university.edu',
    phone: '+1234567890',
    thesisDirector: 'Dr. Jane Smith',
    laboratory: 'AI Research Lab',
    enrollmentDate: '2021-09-01',
    studentId: 'PHD2021001',
    program: 'Computer Science',
    specialization: 'Artificial Intelligence',
    expectedGraduation: '2025-06-01',
    gpa: '3.8',
    status: 'Active'
  });

  const [academicStats, setAcademicStats] = useState({
    publications: 3,
    conferences: 2,
    trainingHours: 120,
    completedCourses: 8,
    totalCourses: 12,
    researchProgress: 75
  });

  const [achievements, setAchievements] = useState([
    { id: 1, title: 'Best Research Paper', date: '2024-09-15', type: 'award', icon: Award },
    { id: 2, title: 'Conference Presentation', date: '2024-08-20', type: 'presentation', icon: BookOpen },
    { id: 3, title: 'Research Grant', date: '2024-07-10', type: 'grant', icon: Shield },
    { id: 4, title: 'Teaching Assistant', date: '2024-06-01', type: 'teaching', icon: GraduationCap }
  ]);

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, action: 'Profile Updated', time: '2 hours ago', icon: Edit3 },
    { id: 2, action: 'Publication Added', time: '1 day ago', icon: BookOpen },
    { id: 3, action: 'Training Completed', time: '3 days ago', icon: Clock },
    { id: 4, action: 'Meeting Scheduled', time: '1 week ago', icon: Calendar }
  ]);

  // Refs for scroll animations
  const profileRef = useRef(null);
  const statsRef = useRef(null);
  const achievementsRef = useRef(null);
  const activityRef = useRef(null);

  const isProfileInView = useInView(profileRef, { once: true, margin: "-100px" });
  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const isAchievementsInView = useInView(achievementsRef, { once: true, margin: "-100px" });
  const isActivityInView = useInView(activityRef, { once: true, margin: "-100px" });

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSaving(false);
    setShowSuccess(true);
    setIsEditing(false);
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const getAchievementColor = (type) => {
    switch (type) {
      case 'award': return 'from-yellow-500 to-amber-600';
      case 'presentation': return 'from-blue-500 to-cyan-600';
      case 'grant': return 'from-green-500 to-emerald-600';
      case 'teaching': return 'from-purple-500 to-pink-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getAchievementIcon = (type) => {
    switch (type) {
      case 'award': return Award;
      case 'presentation': return BookOpen;
      case 'grant': return Shield;
      case 'teaching': return GraduationCap;
      default: return Star;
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
              <User className="w-5 h-5 text-white" />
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
              className="px-3 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white"
            >
              Profile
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
        <div className="w-full max-w-6xl">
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
              My Profile
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Manage your personal information and academic details
            </motion.p>
          </motion.div>

          {/* Profile Card - Login Page Style */}
          <motion.div
            ref={profileRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isProfileInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5" />
              
              <CardHeader className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-6">
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      className="relative"
                    >
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-xl">
                        {getInitials(profile.fullName)}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-blue-500"
                      >
                        <Camera className="w-4 h-4 text-blue-500" />
                      </motion.button>
                    </motion.div>
                    
                    <div className="flex-1">
                      <motion.h2 
                        className="text-2xl font-bold text-gray-900 dark:text-white mb-1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={isProfileInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                        transition={{ delay: 0.3 }}
                      >
                        {profile.fullName}
                      </motion.h2>
                      <motion.p 
                        className="text-gray-600 dark:text-gray-400 mb-2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={isProfileInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                        transition={{ delay: 0.4 }}
                      >
                        {profile.program} • {profile.specialization}
                      </motion.p>
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isProfileInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                        transition={{ delay: 0.5 }}
                      >
                        <Badge variant="success" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                          {profile.status}
                        </Badge>
                      </motion.div>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
                  </motion.button>
                </div>
              </CardHeader>
              
              <CardContent className="relative z-10">
                <form onSubmit={handleUpdate}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      value={profile.fullName}
                      onChange={(e) => setProfile({...profile, fullName: e.target.value})}
                      disabled={!isEditing}
                      icon={User}
                      className={!isEditing ? 'bg-gray-50 dark:bg-gray-800' : ''}
                    />
                    
                    <Input
                      label="Email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({...profile, email: e.target.value})}
                      disabled={!isEditing}
                      icon={Mail}
                      className={!isEditing ? 'bg-gray-50 dark:bg-gray-800' : ''}
                    />
                    
                    <Input
                      label="Phone"
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({...profile, phone: e.target.value})}
                      disabled={!isEditing}
                      icon={Phone}
                      className={!isEditing ? 'bg-gray-50 dark:bg-gray-800' : ''}
                    />
                    
                    <Input
                      label="Student ID"
                      value={profile.studentId}
                      disabled={true}
                      icon={Shield}
                      className="bg-gray-50 dark:bg-gray-800"
                    />
                    
                    <Input
                      label="Thesis Director"
                      value={profile.thesisDirector}
                      disabled={true}
                      icon={GraduationCap}
                      className="bg-gray-50 dark:bg-gray-800"
                    />
                    
                    <Input
                      label="Laboratory"
                      value={profile.laboratory}
                      disabled={true}
                      icon={Building}
                      className="bg-gray-50 dark:bg-gray-800"
                    />
                    
                    <Input
                      label="Enrollment Date"
                      type="date"
                      value={profile.enrollmentDate}
                      disabled={true}
                      icon={Calendar}
                      className="bg-gray-50 dark:bg-gray-800"
                    />
                    
                    <Input
                      label="Expected Graduation"
                      type="date"
                      value={profile.expectedGraduation}
                      disabled={true}
                      icon={Award}
                      className="bg-gray-50 dark:bg-gray-800"
                    />
                  </div>
                  
                  {isEditing && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-end space-x-4 mt-6"
                    >
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        loading={isSaving}
                        className="flex items-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save Changes</span>
                      </Button>
                    </motion.div>
                  )}
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Academic Stats - Centered */}
          <motion.div
            ref={statsRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isStatsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {[
              { title: 'Publications', value: academicStats.publications, icon: BookOpen, color: 'from-blue-500 to-cyan-600' },
              { title: 'Conferences', value: academicStats.conferences, icon: Calendar, color: 'from-purple-500 to-pink-600' },
              { title: 'Training Hours', value: academicStats.trainingHours, icon: Clock, color: 'from-orange-500 to-amber-600' },
              { title: 'Courses', value: `${academicStats.completedCourses}/${academicStats.totalCourses}`, icon: GraduationCap, color: 'from-emerald-500 to-teal-600' }
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ y: 20, opacity: 0, scale: 0.9 }}
                animate={isStatsInView ? { y: 0, opacity: 1, scale: 1 } : { y: 20, opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -4, scale: 1.02 }}
                className={cn(
                  'relative overflow-hidden rounded-2xl p-6 cursor-pointer group',
                  'bg-gradient-to-br', stat.color,
                  'shadow-xl hover:shadow-2xl transition-all duration-300',
                  'before:absolute before:inset-0 before:bg-white/10 before:backdrop-blur-sm',
                  'hover:before:bg-white/20'
                )}
              >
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
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Achievements - Centered */}
          <motion.div
            ref={achievementsRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isAchievementsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-amber-500/5" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center space-x-2 text-yellow-600 dark:text-yellow-400">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Award className="w-5 h-5" />
                  </motion.div>
                  <span>Achievements & Milestones</span>
                </CardTitle>
                <CardDescription className="text-yellow-600/70 dark:text-yellow-400/70">
                  Your academic accomplishments and recognitions
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => {
                    const IconComponent = getAchievementIcon(achievement.type);
                    return (
                      <motion.div
                        key={achievement.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={isAchievementsInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                        transition={{ delay: 0.1 * index }}
                        whileHover={{ y: -2, scale: 1.02 }}
                        className={cn(
                          'p-4 rounded-xl border border-gray-200 dark:border-gray-700',
                          'hover:shadow-lg transition-all duration-200 group'
                        )}
                      >
                        <div className="flex items-center space-x-3">
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                            className={cn(
                              'p-2 rounded-lg bg-gradient-to-br',
                              getAchievementColor(achievement.type)
                            )}
                          >
                            <IconComponent className="w-5 h-5 text-white" />
                          </motion.div>
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                              {achievement.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {formatDate(achievement.date)}
                            </p>
                          </div>
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={isAchievementsInView ? { scale: 1 } : { scale: 0 }}
                            transition={{ delay: 0.2 + (index * 0.1) }}
                          >
                            <Sparkles className="w-4 h-4 text-yellow-500" />
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity - Centered */}
          <motion.div
            ref={activityRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isActivityInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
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
                    <Clock className="w-5 h-5" />
                  </motion.div>
                  <span>Recent Activity</span>
                </CardTitle>
                <CardDescription className="text-green-600/70 dark:text-green-400/70">
                  Your latest profile activities and updates
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ x: -20, opacity: 0 }}
                      animate={isActivityInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                        className="p-2 rounded-full bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400"
                      >
                        <activity.icon className="w-4 h-4" />
                      </motion.div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {activity.action}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {activity.time}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Success Message */}
          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.9 }}
                className="fixed bottom-4 right-4 z-50"
              >
                <Card className="bg-green-500 text-white shadow-xl">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      >
                        <CheckCircle className="w-5 h-5" />
                      </motion.div>
                      <span className="font-medium">Profile updated successfully!</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}