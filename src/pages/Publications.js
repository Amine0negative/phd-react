import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  BookOpen, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Download,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  Sparkles,
  FileText,
  Calendar,
  User,
  Award,
  TrendingUp,
  BarChart3,
  Filter,
  Search,
  ArrowRight,
  Globe,
  Book,
  FileCheck,
  Zap,
  Sun,
  Moon,
  LogOut,
  ArrowLeft
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Table from '../components/ui/Table';
import { cn, formatDate } from '../lib/utils';

export default function Publications() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  
  const [publications, setPublications] = useState([
    {
      id: 1, 
      title: 'AI in Healthcare: A Comprehensive Review', 
      authors: 'John Doe, Dr. Jane Smith, Dr. Mike Johnson',
      journal: 'Nature Medicine', 
      date: '2023-05-10', 
      verified: true,
      type: 'JOURNAL_ARTICLE',
      impactFactor: 82.9,
      citations: 45,
      doi: '10.1038/s41591-023-01234-5'
    },
    {
      id: 2, 
      title: 'Machine Learning Advances in Medical Diagnosis', 
      authors: 'John Doe, Dr. Sarah Wilson',
      journal: 'IEEE Transactions on Medical Imaging', 
      date: '2023-08-15', 
      verified: true,
      type: 'JOURNAL_ARTICLE',
      impactFactor: 10.048,
      citations: 23,
      doi: '10.1109/TMI.2023.3456789'
    },
    {
      id: 3, 
      title: 'Data Science Applications in Healthcare Analytics', 
      authors: 'John Doe, Dr. Robert Brown, Dr. Lisa Davis',
      journal: 'ACM Computing Surveys', 
      date: '2024-01-20', 
      verified: true,
      type: 'JOURNAL_ARTICLE',
      impactFactor: 16.6,
      citations: 12,
      doi: '10.1145/1234567.8901234'
    },
    {
      id: 4, 
      title: 'Deep Learning for Medical Image Analysis', 
      authors: 'John Doe, Dr. Emily Chen',
      journal: 'International Conference on Medical AI', 
      date: '2024-03-15', 
      verified: false,
      type: 'CONFERENCE_PAPER',
      impactFactor: null,
      citations: 8,
      doi: '10.1007/978-3-031-45678-9_12'
    }
  ]);
  
  const [formData, setFormData] = useState({
    title: '', 
    authors: '', 
    journal: '', 
    date: '', 
    type: 'JOURNAL_ARTICLE',
    doi: '',
    impactFactor: ''
  });

  // Refs for scroll animations
  const statsRef = useRef(null);
  const formRef = useRef(null);
  const listRef = useRef(null);

  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const isFormInView = useInView(formRef, { once: true, margin: "-100px" });
  const isListInView = useInView(listRef, { once: true, margin: "-100px" });

  const handleAdd = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newPublication = {
      ...formData,
      id: Date.now(),
      verified: false,
      citations: 0,
      impactFactor: formData.impactFactor ? parseFloat(formData.impactFactor) : null
    };
    
    setPublications([...publications, newPublication]);
    setFormData({title: '', authors: '', journal: '', date: '', type: 'JOURNAL_ARTICLE', doi: '', impactFactor: ''});
    setShowForm(false);
    setIsSubmitting(false);
    setShowSuccess(true);
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this publication?')) {
      setPublications(publications.filter(pub => pub.id !== id));
    }
  };

  const handleEdit = (publication) => {
    setFormData(publication);
    setShowForm(true);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const verifiedCount = publications.filter(p => p.verified).length;
  const totalCitations = publications.reduce((sum, pub) => sum + pub.citations, 0);
  const avgImpactFactor = publications
    .filter(pub => pub.impactFactor)
    .reduce((sum, pub) => sum + pub.impactFactor, 0) / publications.filter(pub => pub.impactFactor).length;

  const filteredPublications = publications.filter(pub => {
    const matchesSearch = pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pub.journal.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pub.authors.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || pub.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const publicationTypes = [
    { value: 'JOURNAL_ARTICLE', label: 'Journal Article', icon: BookOpen, color: 'from-blue-500 to-cyan-600' },
    { value: 'CONFERENCE_PAPER', label: 'Conference Paper', icon: Calendar, color: 'from-purple-500 to-pink-600' },
    { value: 'BOOK_CHAPTER', label: 'Book Chapter', icon: Book, color: 'from-green-500 to-emerald-600' },
    { value: 'PATENT', label: 'Patent', icon: Award, color: 'from-orange-500 to-amber-600' }
  ];

  const getTypeIcon = (type) => {
    const typeInfo = publicationTypes.find(t => t.value === type);
    return typeInfo ? typeInfo.icon : BookOpen;
  };

  const getTypeColor = (type) => {
    const typeInfo = publicationTypes.find(t => t.value === type);
    return typeInfo ? typeInfo.color : 'from-gray-500 to-gray-600';
  };

  const columns = [
    {
      header: 'Publication',
      accessor: 'title',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-start space-x-3">
          <motion.div
            whileHover={{ rotate: 360 }}
            transcdition={{ duration: 0.5 }}
            className={cn(
              'p-2 rounded-lg bg-gradient-to-br flex-shrink-0',
              getTypeColor(row.type)
            )}
          >
            {React.createElement(getTypeIcon(row.type), { className: "w-4 h-4 text-white" })}
          </motion.div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-gray-900 dark:text-white truncate">{value}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{row.authors}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500">{row.journal}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Date',
      accessor: 'date',
      sortable: true,
      render: (value) => formatDate(value)
    },
    {
      header: 'Citations',
      accessor: 'citations',
      sortable: true,
      render: (value) => (
        <div className="flex items-center space-x-1">
          <TrendingUp className="w-4 h-4 text-green-500" />
          <span className="font-medium text-green-600">{value}</span>
        </div>
      )
    },
    {
      header: 'Impact Factor',
      accessor: 'impactFactor',
      sortable: true,
      render: (value) => value ? (
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 text-yellow-500" />
          <span className="font-medium text-yellow-600">{value}</span>
        </div>
      ) : (
        <span className="text-gray-400">N/A</span>
      )
    },
    {
      header: 'Status',
      accessor: 'verified',
      sortable: true,
      render: (value) => <StatusBadge status={value ? 'approved' : 'pending'} />
    }
  ];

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
              onClick={() => navigate('/student/publications')}
              className="px-3 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white"
            >
              Publications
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
              Publications
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Manage your research publications and track your academic impact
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
                title: 'Total Publications', 
                value: publications.length, 
                icon: BookOpen, 
                color: 'from-blue-500 to-cyan-600',
                description: 'Research outputs'
              },
              { 
                title: 'Verified', 
                value: verifiedCount, 
                icon: CheckCircle, 
                color: 'from-green-500 to-emerald-600',
                description: `${verifiedCount >= 3 ? 'Requirement met!' : `${3 - verifiedCount} more needed`}`
              },
              { 
                title: 'Total Citations', 
                value: totalCitations, 
                icon: TrendingUp, 
                color: 'from-purple-500 to-pink-600',
                description: 'Academic impact'
              },
              { 
                title: 'Avg Impact Factor', 
                value: avgImpactFactor ? avgImpactFactor.toFixed(1) : 'N/A', 
                icon: Star, 
                color: 'from-orange-500 to-amber-600',
                description: 'Journal quality'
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

          {/* Add Publication Form - Centered */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                ref={formRef}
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
                      <span>Add New Publication</span>
                    </CardTitle>
                    <CardDescription className="text-blue-600/70 dark:text-blue-400/70">
                      Submit your research publication for verification
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <form onSubmit={handleAdd} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                          label="Publication Title"
                          value={formData.title}
                          onChange={(e) => setFormData({...formData, title: e.target.value})}
                          icon={FileText}
                          required
                        />
                        
                        <Input
                          label="Authors"
                          value={formData.authors}
                          onChange={(e) => setFormData({...formData, authors: e.target.value})}
                          icon={User}
                          required
                        />
                        
                        <Input
                          label="Journal/Conference"
                          value={formData.journal}
                          onChange={(e) => setFormData({...formData, journal: e.target.value})}
                          icon={BookOpen}
                          required
                        />
                        
                        <Input
                          label="Publication Date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                          icon={Calendar}
                          required
                        />
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Publication Type
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {publicationTypes.map((type) => (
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
                          label="DOI (Optional)"
                          value={formData.doi}
                          onChange={(e) => setFormData({...formData, doi: e.target.value})}
                          icon={Globe}
                        />
                        
                        <Input
                          label="Impact Factor (Optional)"
                          type="number"
                          step="0.1"
                          value={formData.impactFactor}
                          onChange={(e) => setFormData({...formData, impactFactor: e.target.value})}
                          icon={Star}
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
                          <span>Add Publication</span>
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Publications List - Centered */}
          <motion.div
            ref={listRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isListInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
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
                        <BookOpen className="w-5 h-5" />
                      </motion.div>
                      <span>My Publications ({publications.length})</span>
                    </CardTitle>
                    <CardDescription className="text-purple-600/70 dark:text-purple-400/70">
                      Your research publications and academic contributions
                    </CardDescription>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowForm(!showForm)}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{showForm ? 'Cancel' : 'Add Publication'}</span>
                    </motion.button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <Table
                  data={filteredPublications}
                  columns={columns}
                  searchable={false}
                  sortable={true}
                  filterable={false}
                  pagination={true}
                  pageSize={5}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  emptyMessage="No publications found"
                  emptyIcon={BookOpen}
                />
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
                      <span className="font-medium">Publication added successfully!</span>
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