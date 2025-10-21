import React, { useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Download, 
  Eye, 
  Edit, 
  Trash2, 
  Search, 
  Filter, 
  PlusCircle, 
  BarChart, 
  Users, 
  CalendarDays, 
  AlertCircle, 
  CheckCircle, 
  XCircle, 
  Clock,
  Star,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  LogOut,
  Settings,
  TrendingUp,
  Award,
  Shield,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Table from '../components/ui/Table';
import { cn, formatDate } from '../lib/utils';

export default function AdminReports() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  const [reports, setReports] = useState([
    {
      id: 1,
      title: 'Student Progress Report Q3 2024',
      type: 'progress',
      status: 'completed',
      createdBy: 'Dr. Jane Smith',
      createdAt: '2024-10-15',
      lastModified: '2024-10-15',
      fileSize: '2.3 MB',
      downloads: 45,
      description: 'Comprehensive report on student academic progress'
    },
    {
      id: 2,
      title: 'Publication Analytics 2024',
      type: 'analytics',
      status: 'pending',
      createdBy: 'Dr. Robert Brown',
      createdAt: '2024-10-14',
      lastModified: '2024-10-14',
      fileSize: '1.8 MB',
      downloads: 23,
      description: 'Analysis of publication trends and impact'
    },
    {
      id: 3,
      title: 'Defense Schedule Report',
      type: 'schedule',
      status: 'draft',
      createdBy: 'Dr. Lisa Davis',
      createdAt: '2024-10-13',
      lastModified: '2024-10-13',
      fileSize: '0.9 MB',
      downloads: 12,
      description: 'Upcoming defense schedules and preparations'
    },
    {
      id: 4,
      title: 'Faculty Performance Review',
      type: 'performance',
      status: 'completed',
      createdBy: 'Dr. Mike Johnson',
      createdAt: '2024-10-12',
      lastModified: '2024-10-12',
      fileSize: '3.1 MB',
      downloads: 67,
      description: 'Annual faculty performance evaluation'
    },
    {
      id: 5,
      title: 'System Usage Statistics',
      type: 'system',
      status: 'completed',
      createdBy: 'Admin System',
      createdAt: '2024-10-11',
      lastModified: '2024-10-11',
      fileSize: '1.2 MB',
      downloads: 34,
      description: 'Platform usage analytics and metrics'
    }
  ]);

  const [reportStats, setReportStats] = useState({
    totalReports: 5,
    completedReports: 3,
    pendingReports: 1,
    draftReports: 1,
    totalDownloads: 181,
    averageFileSize: '1.86 MB'
  });

  // Refs for scroll animations
  const statsRef = useRef(null);
  const tableRef = useRef(null);

  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const isTableInView = useInView(tableRef, { once: true, margin: "-100px" });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const filteredReports = useMemo(() => {
    return reports.filter(report => {
      const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          report.createdBy.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
      const matchesType = filterType === 'all' || report.type === filterType;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [reports, searchTerm, filterStatus, filterType]);

  const sortedReports = useMemo(() => {
    return [...filteredReports].sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];
      
      if (sortField === 'createdAt' || sortField === 'lastModified') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }, [filteredReports, sortField, sortDirection]);

  const paginatedReports = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedReports.slice(startIndex, startIndex + pageSize);
  }, [sortedReports, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredReports.length / pageSize);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      setReports(reports.filter(report => report.id !== id));
    }
  };

  const handleDownload = (report) => {
    // Simulate download
    console.log(`Downloading ${report.title}...`);
  };

  const handleView = (report) => {
    // Simulate view
    console.log(`Viewing ${report.title}...`);
  };

  const handleEdit = (report) => {
    // Simulate edit
    console.log(`Editing ${report.title}...`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'pending': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'draft': return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'progress': return TrendingUp;
      case 'analytics': return BarChart;
      case 'schedule': return CalendarDays;
      case 'performance': return Award;
      case 'system': return Shield;
      default: return FileText;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'progress': return 'from-blue-500 to-cyan-600';
      case 'analytics': return 'from-purple-500 to-pink-600';
      case 'schedule': return 'from-green-500 to-emerald-600';
      case 'performance': return 'from-orange-500 to-amber-600';
      case 'system': return 'from-gray-500 to-gray-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const columns = [
    {
      header: 'Report',
      accessor: 'title',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-start space-x-3">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className={cn(
              'p-2 rounded-lg bg-gradient-to-br flex-shrink-0',
              getTypeColor(row.type)
            )}
          >
            {React.createElement(getTypeIcon(row.type), { className: "w-4 h-4 text-white" })}
          </motion.div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-gray-900 dark:text-white truncate">{value}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{row.description}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500">by {row.createdBy}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Type',
      accessor: 'type',
      sortable: true,
      render: (value) => (
        <Badge className={cn('capitalize', getTypeColor(value))}>
          {value}
        </Badge>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (value) => <StatusBadge status={value} />
    },
    {
      header: 'Created',
      accessor: 'createdAt',
      sortable: true,
      render: (value) => formatDate(value)
    },
    {
      header: 'Downloads',
      accessor: 'downloads',
      sortable: true,
      render: (value) => (
        <div className="flex items-center space-x-1">
          <Download className="w-4 h-4 text-blue-500" />
          <span className="font-medium text-blue-600">{value}</span>
        </div>
      )
    },
    {
      header: 'Size',
      accessor: 'fileSize',
      sortable: true,
      render: (value) => (
        <span className="text-gray-600 dark:text-gray-400">{value}</span>
      )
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
              <FileText className="w-5 h-5 text-white" />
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
              onClick={() => navigate('/admin/reports')}
              className="px-3 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white"
            >
              Reports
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
              Admin Reports
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Generate and manage comprehensive system reports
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
                title: 'Total Reports', 
                value: reportStats.totalReports, 
                icon: FileText, 
                color: 'from-blue-500 to-cyan-600',
                description: 'All generated reports'
              },
              { 
                title: 'Completed', 
                value: reportStats.completedReports, 
                icon: CheckCircle, 
                color: 'from-green-500 to-emerald-600',
                description: 'Ready for download'
              },
              { 
                title: 'Total Downloads', 
                value: reportStats.totalDownloads, 
                icon: Download, 
                color: 'from-purple-500 to-pink-600',
                description: 'Report downloads'
              },
              { 
                title: 'Avg File Size', 
                value: reportStats.averageFileSize, 
                icon: Shield, 
                color: 'from-orange-500 to-amber-600',
                description: 'Average report size'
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

          {/* Reports Table - Centered */}
          <motion.div
            ref={tableRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isTableInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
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
                        <FileText className="w-5 h-5" />
                      </motion.div>
                      <span>System Reports ({reports.length})</span>
                    </CardTitle>
                    <CardDescription className="text-purple-600/70 dark:text-purple-400/70">
                      Comprehensive reports and analytics
                    </CardDescription>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Generate Report</span>
                    </motion.button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                {/* Filters */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="relative flex-1 min-w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search reports..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="draft">Draft</option>
                  </select>
                  
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="progress">Progress</option>
                    <option value="analytics">Analytics</option>
                    <option value="schedule">Schedule</option>
                    <option value="performance">Performance</option>
                    <option value="system">System</option>
                  </select>
                </div>

                {/* Table */}
                <Table
                  data={paginatedReports}
                  columns={columns}
                  searchable={false}
                  sortable={true}
                  filterable={false}
                  pagination={true}
                  pageSize={pageSize}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onView={handleView}
                  onDownload={handleDownload}
                  emptyMessage="No reports found"
                  emptyIcon={FileText}
                />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}