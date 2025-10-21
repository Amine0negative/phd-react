import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Megaphone, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Play,
  Pause,
  Stop,
  Calendar,
  Users,
  Target,
  TrendingUp,
  BarChart3,
  CheckCircle,
  Clock,
  AlertCircle,
  Search,
  Star,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  LogOut,
  Settings,
  Zap,
  Award,
  Shield,
  Globe
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { cn, formatDate } from '../lib/utils';

export default function AdminCampaigns() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      title: 'PhD Registration Drive 2024',
      description: 'Encourage new PhD student registrations for the upcoming semester',
      status: 'active',
      type: 'registration',
      startDate: '2024-10-01',
      endDate: '2024-12-31',
      targetAudience: 'Prospective Students',
      participants: 45,
      targetParticipants: 100,
      budget: 5000,
      spent: 3200,
      createdBy: 'Dr. Jane Smith',
      createdAt: '2024-09-15'
    },
    {
      id: 2,
      title: 'Publication Awareness Campaign',
      description: 'Promote research publication requirements and guidelines',
      status: 'completed',
      type: 'awareness',
      startDate: '2024-08-01',
      endDate: '2024-09-30',
      targetAudience: 'Current Students',
      participants: 78,
      targetParticipants: 80,
      budget: 3000,
      spent: 2800,
      createdBy: 'Dr. Robert Brown',
      createdAt: '2024-07-20'
    },
    {
      id: 3,
      title: 'Defense Preparation Workshop',
      description: 'Help students prepare for their PhD defense presentations',
      status: 'scheduled',
      type: 'workshop',
      startDate: '2024-11-15',
      endDate: '2024-11-20',
      targetAudience: 'Final Year Students',
      participants: 0,
      targetParticipants: 25,
      budget: 2000,
      spent: 0,
      createdBy: 'Dr. Lisa Davis',
      createdAt: '2024-10-10'
    },
    {
      id: 4,
      title: 'Research Ethics Training',
      description: 'Mandatory training on research ethics and academic integrity',
      status: 'draft',
      type: 'training',
      startDate: '2024-12-01',
      endDate: '2024-12-15',
      targetAudience: 'All Students',
      participants: 0,
      targetParticipants: 150,
      budget: 4000,
      spent: 0,
      createdBy: 'Dr. Mike Johnson',
      createdAt: '2024-10-05'
    }
  ]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'registration',
    startDate: '',
    endDate: '',
    targetAudience: '',
    targetParticipants: '',
    budget: ''
  });

  // Refs for scroll animations
  const statsRef = useRef(null);
  const campaignsRef = useRef(null);

  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const isCampaignsInView = useInView(campaignsRef, { once: true, margin: "-100px" });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newCampaign = {
      ...formData,
      id: Date.now(),
      status: 'draft',
      participants: 0,
      spent: 0,
      createdBy: 'Current Admin',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setCampaigns([...campaigns, newCampaign]);
    setFormData({title: '', description: '', type: 'registration', startDate: '', endDate: '', targetAudience: '', targetParticipants: '', budget: ''});
    setShowForm(false);
    setIsSubmitting(false);
    setShowSuccess(true);
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this campaign?')) {
      setCampaigns(campaigns.filter(campaign => campaign.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.id === id ? { ...campaign, status: newStatus } : campaign
    ));
  };

  const campaignStats = {
    totalCampaigns: campaigns.length,
    activeCampaigns: campaigns.filter(c => c.status === 'active').length,
    completedCampaigns: campaigns.filter(c => c.status === 'completed').length,
    totalParticipants: campaigns.reduce((sum, c) => sum + c.participants, 0),
    totalBudget: campaigns.reduce((sum, c) => sum + c.budget, 0),
    totalSpent: campaigns.reduce((sum, c) => sum + c.spent, 0)
  };

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.targetAudience.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || campaign.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const campaignTypes = [
    { value: 'registration', label: 'Registration', icon: Users, color: 'from-blue-500 to-cyan-600' },
    { value: 'awareness', label: 'Awareness', icon: Megaphone, color: 'from-purple-500 to-pink-600' },
    { value: 'workshop', label: 'Workshop', icon: Target, color: 'from-green-500 to-emerald-600' },
    { value: 'training', label: 'Training', icon: Award, color: 'from-orange-500 to-amber-600' }
  ];

  const getTypeIcon = (type) => {
    const typeInfo = campaignTypes.find(t => t.value === type);
    return typeInfo ? typeInfo.icon : Megaphone;
  };

  const getTypeColor = (type) => {
    const typeInfo = campaignTypes.find(t => t.value === type);
    return typeInfo ? typeInfo.color : 'from-gray-500 to-gray-600';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'completed': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'scheduled': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'draft': return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return Play;
      case 'completed': return CheckCircle;
      case 'scheduled': return Clock;
      case 'draft': return Edit;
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
              <Megaphone className="w-5 h-5 text-white" />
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
              onClick={() => navigate('/admin/campaigns')}
              className="px-3 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white"
            >
              Campaigns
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
              Admin Campaigns
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Create and manage marketing campaigns for your PhD program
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
                title: 'Total Campaigns', 
                value: campaignStats.totalCampaigns, 
                icon: Megaphone, 
                color: 'from-blue-500 to-cyan-600',
                description: 'All campaigns created'
              },
              { 
                title: 'Active Campaigns', 
                value: campaignStats.activeCampaigns, 
                icon: Play, 
                color: 'from-green-500 to-emerald-600',
                description: 'Currently running'
              },
              { 
                title: 'Total Participants', 
                value: campaignStats.totalParticipants, 
                icon: Users, 
                color: 'from-purple-500 to-pink-600',
                description: 'Campaign participants'
              },
              { 
                title: 'Total Budget', 
                value: `$${campaignStats.totalBudget.toLocaleString()}`, 
                icon: TrendingUp, 
                color: 'from-orange-500 to-amber-600',
                description: 'Allocated budget'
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

          {/* Create Campaign Form - Centered */}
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
                        <Plus className="w-5 h-5" />
                      </motion.div>
                      <span>Create New Campaign</span>
                    </CardTitle>
                    <CardDescription className="text-blue-600/70 dark:text-blue-400/70">
                      Set up a new marketing campaign for your PhD program
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <form onSubmit={handleCreate} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                          label="Campaign Title"
                          value={formData.title}
                          onChange={(e) => setFormData({...formData, title: e.target.value})}
                          icon={Megaphone}
                          required
                        />
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Campaign Type
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {campaignTypes.map((type) => (
                              <motion.button
                                key={type.value}
                                type="button"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setFormData({...formData, type: type.value})}
                                className={cn(
                                  'p-3 rounded-lg border-2 transition-all duration-200 text-left',
                                  formData.type === type.value
                                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                    : 'border-gray-200 hover:border-gray-300 dark:border-gray-600'
                                )}
                              >
                                <div className="flex items-center space-x-2">
                                  <type.icon className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm font-medium">{type.label}</span>
                                </div>
                              </motion.button>
                            ))}
                          </div>
                        </div>
                        
                        <Input
                          label="Start Date"
                          type="date"
                          value={formData.startDate}
                          onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                          icon={Calendar}
                          required
                        />
                        
                        <Input
                          label="End Date"
                          type="date"
                          value={formData.endDate}
                          onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                          icon={Calendar}
                          required
                        />
                        
                        <Input
                          label="Target Audience"
                          value={formData.targetAudience}
                          onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                          icon={Users}
                          required
                        />
                        
                        <Input
                          label="Target Participants"
                          type="number"
                          value={formData.targetParticipants}
                          onChange={(e) => setFormData({...formData, targetParticipants: e.target.value})}
                          icon={Target}
                          required
                        />
                        
                        <Input
                          label="Budget ($)"
                          type="number"
                          value={formData.budget}
                          onChange={(e) => setFormData({...formData, budget: e.target.value})}
                          icon={TrendingUp}
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Description
                        </label>
                        <textarea
                          value={formData.description}
                          onChange={(e) => setFormData({...formData, description: e.target.value})}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Describe your campaign goals and strategy..."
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
                          <Plus className="w-4 h-4" />
                          <span>Create Campaign</span>
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Campaigns List - Centered */}
          <motion.div
            ref={campaignsRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isCampaignsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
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
                        <Megaphone className="w-5 h-5" />
                      </motion.div>
                      <span>Campaigns ({campaigns.length})</span>
                    </CardTitle>
                    <CardDescription className="text-purple-600/70 dark:text-purple-400/70">
                      Manage your marketing campaigns and track their performance
                    </CardDescription>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search campaigns..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                    
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="completed">Completed</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="draft">Draft</option>
                    </select>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowForm(!showForm)}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{showForm ? 'Cancel' : 'Create Campaign'}</span>
                    </motion.button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCampaigns.map((campaign, index) => {
                    const TypeIcon = getTypeIcon(campaign.type);
                    const StatusIcon = getStatusIcon(campaign.status);
                    const progressPercentage = (campaign.participants / campaign.targetParticipants) * 100;
                    
                    return (
                      <motion.div
                        key={campaign.id}
                        initial={{ y: 20, opacity: 0 }}
                        animate={isCampaignsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                        transition={{ delay: 0.1 * index }}
                        whileHover={{ y: -4, scale: 1.02 }}
                        className="relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 group"
                      >
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <motion.div
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.5 }}
                              className={cn(
                                'p-2 rounded-lg bg-gradient-to-br',
                                getTypeColor(campaign.type)
                              )}
                            >
                              <TypeIcon className="w-5 h-5 text-white" />
                            </motion.div>
                            
                            <div className="flex items-center space-x-2">
                              <StatusIcon className={cn('w-4 h-4', getStatusColor(campaign.status).split(' ')[0])} />
                              <Badge className={getStatusColor(campaign.status)}>
                                {campaign.status}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="mb-4">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">
                              {campaign.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                              {campaign.description}
                            </p>
                            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
                              <span>{campaign.targetAudience}</span>
                              <span>{formatDate(campaign.startDate)}</span>
                            </div>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-gray-600 dark:text-gray-400">Progress</span>
                              <span className="font-medium text-gray-900 dark:text-white">
                                {campaign.participants}/{campaign.targetParticipants}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(progressPercentage, 100)}%` }}
                                transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                                className={cn(
                                  'h-2 rounded-full',
                                  progressPercentage >= 100 ? 'bg-green-500' :
                                  progressPercentage >= 75 ? 'bg-blue-500' :
                                  progressPercentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                )}
                              />
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              <span className="font-medium">${campaign.spent.toLocaleString()}</span>
                              <span className="text-gray-400"> / ${campaign.budget.toLocaleString()}</span>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStatusChange(campaign.id, campaign.status === 'active' ? 'paused' : 'active')}
                              >
                                {campaign.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDelete(campaign.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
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
                      <span className="font-medium">Campaign created successfully!</span>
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