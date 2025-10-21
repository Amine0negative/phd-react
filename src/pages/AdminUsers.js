import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  UserPlus, 
  Edit, 
  Trash2, 
  Eye, 
  Shield,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  BookOpen,
  Award,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  LogOut,
  Settings,
  Search,
  Filter,
  Plus,
  UserCheck,
  UserX,
  Crown,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { cn, formatDate, getInitials } from '../lib/utils';

export default function AdminUsers() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@university.edu',
      role: 'student',
      status: 'active',
      phone: '+1234567890',
      enrollmentDate: '2021-09-01',
      lastLogin: '2024-10-15',
      publications: 3,
      conferences: 2,
      trainingHours: 120,
      avatar: null
    },
    {
      id: 2,
      name: 'Dr. Jane Smith',
      email: 'jane.smith@university.edu',
      role: 'director',
      status: 'active',
      phone: '+1234567891',
      enrollmentDate: '2018-01-15',
      lastLogin: '2024-10-14',
      publications: 15,
      conferences: 8,
      trainingHours: 0,
      avatar: null
    },
    {
      id: 3,
      name: 'Dr. Robert Brown',
      email: 'robert.brown@university.edu',
      role: 'director',
      status: 'active',
      phone: '+1234567892',
      enrollmentDate: '2017-03-20',
      lastLogin: '2024-10-13',
      publications: 22,
      conferences: 12,
      trainingHours: 0,
      avatar: null
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@university.edu',
      role: 'student',
      status: 'pending',
      phone: '+1234567893',
      enrollmentDate: '2023-09-01',
      lastLogin: '2024-10-12',
      publications: 1,
      conferences: 0,
      trainingHours: 45,
      avatar: null
    },
    {
      id: 5,
      name: 'Mike Johnson',
      email: 'mike.johnson@university.edu',
      role: 'student',
      status: 'inactive',
      phone: '+1234567894',
      enrollmentDate: '2020-09-01',
      lastLogin: '2024-09-15',
      publications: 2,
      conferences: 1,
      trainingHours: 80,
      avatar: null
    },
    {
      id: 6,
      name: 'Dr. Lisa Davis',
      email: 'lisa.davis@university.edu',
      role: 'admin',
      status: 'active',
      phone: '+1234567895',
      enrollmentDate: '2015-08-01',
      lastLogin: '2024-10-15',
      publications: 35,
      conferences: 20,
      trainingHours: 0,
      avatar: null
    }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'student',
    phone: '',
    password: ''
  });

  // Refs for scroll animations
  const statsRef = useRef(null);
  const usersRef = useRef(null);

  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const isUsersInView = useInView(usersRef, { once: true, margin: "-100px" });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newUser = {
      ...formData,
      id: Date.now(),
      status: 'pending',
      enrollmentDate: new Date().toISOString().split('T')[0],
      lastLogin: null,
      publications: 0,
      conferences: 0,
      trainingHours: 0,
      avatar: null
    };
    
    setUsers([...users, newUser]);
    setFormData({name: '', email: '', role: 'student', phone: '', password: ''});
    setShowForm(false);
    setIsSubmitting(false);
    setShowSuccess(true);
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setUsers(users.map(user => 
      user.id === id ? { ...user, status: newStatus } : user
    ));
  };

  const userStats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    pendingUsers: users.filter(u => u.status === 'pending').length,
    students: users.filter(u => u.role === 'student').length,
    directors: users.filter(u => u.role === 'director').length,
    admins: users.filter(u => u.role === 'admin').length
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return Crown;
      case 'director': return GraduationCap;
      case 'student': return BookOpen;
      default: return Users;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'from-red-500 to-pink-600';
      case 'director': return 'from-purple-500 to-indigo-600';
      case 'student': return 'from-blue-500 to-cyan-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'pending': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'inactive': return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return CheckCircle;
      case 'pending': return Clock;
      case 'inactive': return UserX;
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
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-semibold">Admin Portal</span>
          </motion.div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/admin/dashboard')}
              className="px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              Dashboard
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/admin/users')}
              className="px-3 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white"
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
              Admin Users
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Manage all users in your PhD tracking system
            </motion.p>
          </motion.div>

          {/* Stats Cards - Centered */}
          <motion.div
            ref={statsRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isStatsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {[
              { 
                title: 'Total Users', 
                value: userStats.totalUsers, 
                icon: Users, 
                color: 'from-blue-500 to-cyan-600',
                description: 'All registered users'
              },
              { 
                title: 'Active Users', 
                value: userStats.activeUsers, 
                icon: UserCheck, 
                color: 'from-green-500 to-emerald-600',
                description: 'Currently active'
              },
              { 
                title: 'Students', 
                value: userStats.students, 
                icon: BookOpen, 
                color: 'from-purple-500 to-pink-600',
                description: 'PhD students'
              },
              { 
                title: 'Directors', 
                value: userStats.directors, 
                icon: GraduationCap, 
                color: 'from-orange-500 to-amber-600',
                description: 'Thesis directors'
              }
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
                    <p className="text-sm text-white/70">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Create User Form - Centered */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="mb-12"
              >
                <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5" />
                  <CardHeader className="relative z-10">
                    <CardTitle className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <UserPlus className="w-5 h-5" />
                      </motion.div>
                      <span>Create New User</span>
                    </CardTitle>
                    <CardDescription className="text-blue-600/70 dark:text-blue-400/70">
                      Add a new user to the system
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <form onSubmit={handleCreate} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                          label="Full Name"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          icon={Users}
                          required
                        />
                        
                        <Input
                          label="Email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          icon={Mail}
                          required
                        />
                        
                        <Input
                          label="Phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          icon={Phone}
                        />
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Role
                          </label>
                          <select
                            value={formData.role}
                            onChange={(e) => setFormData({...formData, role: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                          >
                            <option value="student">Student</option>
                            <option value="director">Director</option>
                            <option value="admin">Admin</option>
                          </select>
                        </div>
                        
                        <Input
                          label="Password"
                          type="password"
                          value={formData.password}
                          onChange={(e) => setFormData({...formData, password: e.target.value})}
                          icon={Shield}
                          required
                        />
                      </div>
                      
                      <div className="flex justify-end space-x-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setShowForm(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          loading={isSubmitting}
                          className="flex items-center space-x-2"
                        >
                          <UserPlus className="w-4 h-4" />
                          <span>Create User</span>
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Users List - Centered */}
          <motion.div
            ref={usersRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isUsersInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5" />
              <CardHeader className="relative z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2 text-purple-600 dark:text-purple-400">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Users className="w-5 h-5" />
                      </motion.div>
                      <span>System Users ({users.length})</span>
                    </CardTitle>
                    <CardDescription className="text-purple-600/70 dark:text-purple-400/70">
                      Manage all users and their permissions
                    </CardDescription>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                    
                    <select
                      value={filterRole}
                      onChange={(e) => setFilterRole(e.target.value)}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Roles</option>
                      <option value="student">Students</option>
                      <option value="director">Directors</option>
                      <option value="admin">Admins</option>
                    </select>
                    
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowForm(!showForm)}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>{showForm ? 'Cancel' : 'Add User'}</span>
                    </motion.button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredUsers.map((user, index) => {
                    const RoleIcon = getRoleIcon(user.role);
                    const StatusIcon = getStatusIcon(user.status);
                    
                    return (
                      <motion.div
                        key={user.id}
                        initial={{ y: 20, opacity: 0 }}
                        animate={isUsersInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                        transition={{ delay: 0.1 * index }}
                        whileHover={{ y: -4, scale: 1.02 }}
                        className="relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 group"
                      >
                        <div className="p-6">
                          <div className="flex items-center space-x-4 mb-4">
                            <motion.div
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              className="relative"
                            >
                              <div className={cn(
                                'w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold',
                                'bg-gradient-to-br', getRoleColor(user.role)
                              )}>
                                {getInitials(user.name)}
                              </div>
                              <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center"
                              >
                                <RoleIcon className="w-2 h-2 text-gray-600" />
                              </motion.div>
                            </motion.div>
                            
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                                {user.name}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                {user.email}
                              </p>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge className={cn('capitalize', getRoleColor(user.role))}>
                                  {user.role}
                                </Badge>
                                <Badge className={getStatusColor(user.status)}>
                                  {user.status}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600 dark:text-gray-400">Publications</span>
                              <span className="font-medium text-gray-900 dark:text-white">{user.publications}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600 dark:text-gray-400">Conferences</span>
                              <span className="font-medium text-gray-900 dark:text-white">{user.conferences}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600 dark:text-gray-400">Training Hours</span>
                              <span className="font-medium text-gray-900 dark:text-white">{user.trainingHours}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600 dark:text-gray-400">Last Login</span>
                              <span className="font-medium text-gray-900 dark:text-white">
                                {user.lastLogin ? formatDate(user.lastLogin) : 'Never'}
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStatusChange(user.id, user.status === 'active' ? 'inactive' : 'active')}
                              >
                                {user.status === 'active' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDelete(user.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                            
                            <motion.div
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                            >
                              <StatusIcon className={cn('w-4 h-4', getStatusColor(user.status).split(' ')[0])} />
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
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
                      <span className="font-medium">User created successfully!</span>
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