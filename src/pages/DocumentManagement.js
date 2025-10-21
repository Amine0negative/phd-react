import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Upload, 
  FileText, 
  Download, 
  Eye, 
  Trash2, 
  CheckCircle,
  Clock,
  AlertCircle,
  X,
  Plus,
  File,
  Image,
  FileCheck,
  Shield,
  Star,
  Sparkles,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Search,
  Filter,
  Grid,
  List,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge, StatusBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Navigation from '../components/Navigation';
import { cn, formatDate } from '../lib/utils';

export default function DocumentManagement() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const [documents, setDocuments] = useState([
    {
      id: 1, 
      name: 'Bachelor Diploma', 
      type: 'diploma',
      status: 'verified', 
      uploadedAt: '2024-01-15',
      size: '2.3 MB',
      url: '#',
      thumbnail: '/api/placeholder/150/200',
      description: 'Official bachelor degree certificate'
    },
    {
      id: 2, 
      name: 'Academic Transcript', 
      type: 'transcript',
      status: 'pending', 
      uploadedAt: '2024-01-16',
      size: '1.8 MB',
      url: '#',
      thumbnail: '/api/placeholder/150/200',
      description: 'Official academic transcript'
    },
    {
      id: 3, 
      name: 'Curriculum Vitae', 
      type: 'cv',
      status: 'verified', 
      uploadedAt: '2024-01-10',
      size: '0.9 MB',
      url: '#',
      thumbnail: '/api/placeholder/150/200',
      description: 'Updated curriculum vitae'
    },
    {
      id: 4, 
      name: 'ID Card Copy', 
      type: 'id',
      status: 'verified', 
      uploadedAt: '2024-01-08',
      size: '1.2 MB',
      url: '#',
      thumbnail: '/api/placeholder/150/200',
      description: 'National ID card copy'
    },
    {
      id: 5, 
      name: 'Passport Photo', 
      type: 'photo',
      status: 'rejected', 
      uploadedAt: '2024-01-05',
      size: '0.5 MB',
      url: '#',
      thumbnail: '/api/placeholder/150/200',
      description: 'Passport size photograph'
    }
  ]);

  const [requiredDocuments, setRequiredDocuments] = useState([
    { type: 'diploma', name: 'Diploma', required: true, icon: FileCheck },
    { type: 'transcript', name: 'Transcript', required: true, icon: FileText },
    { type: 'cv', name: 'CV', required: true, icon: File },
    { type: 'id', name: 'ID Card', required: true, icon: Shield },
    { type: 'photo', name: 'Photo', required: true, icon: Image }
  ]);

  // Refs for scroll animations
  const uploadRef = useRef(null);
  const documentsRef = useRef(null);
  const fileInputRef = useRef(null);

  const isUploadInView = useInView(uploadRef, { once: true, margin: "-100px" });
  const isDocumentsInView = useInView(documentsRef, { once: true, margin: "-100px" });

  const handleUpload = async (docType) => {
    setIsUploading(true);
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
  };

  const handleFileUpload = useCallback((files) => {
    const fileList = Array.from(files);
    fileList.forEach(file => {
      const newDocument = {
        id: Date.now() + Math.random(),
        name: file.name,
        type: 'other',
        status: 'pending',
        uploadedAt: new Date().toISOString().split('T')[0],
        size: (file.size / 1024 / 1024).toFixed(1) + ' MB',
        url: '#',
        thumbnail: '/api/placeholder/150/200',
        description: 'Uploaded document'
      };
      setDocuments(prev => [...prev, newDocument]);
    });
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    handleFileUpload(files);
  }, [handleFileUpload]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      setDocuments(documents.filter(doc => doc.id !== id));
    }
  };

  const handleDownload = (document) => {
    // Simulate download
    console.log(`Downloading ${document.name}...`);
  };

  const handleView = (document) => {
    // Simulate view
    console.log(`Viewing ${document.name}...`);
  };

  const getDocumentIcon = (type) => {
    const docType = requiredDocuments.find(doc => doc.type === type);
    return docType ? docType.icon : File;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'pending': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'rejected': return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified': return CheckCircle;
      case 'pending': return Clock;
      case 'rejected': return AlertCircle;
      default: return Clock;
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || doc.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const verifiedCount = documents.filter(doc => doc.status === 'verified').length;
  const totalRequired = requiredDocuments.length;
  const completionPercentage = (verifiedCount / totalRequired) * 100;

  return (
    <div className={cn('min-h-screen transition-colors duration-300 relative overflow-hidden', darkMode ? 'dark bg-gray-900' : 'bg-gray-50')}>
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <Navigation userType="student" darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="lg:ml-64 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
    <div>
                <motion.h1 
                  className="text-3xl font-bold text-gray-900 dark:text-white mb-2"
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
                  Document Management
                </motion.h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Upload and manage your academic documents
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === 'grid' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Progress Overview */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Document Completion Status
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {verifiedCount} of {totalRequired} required documents verified
                    </p>
                  </div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white text-xl font-bold"
                  >
                    {Math.round(completionPercentage)}%
                  </motion.div>
                </div>
                
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${completionPercentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-3 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full"
                  />
                </div>
                
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upload Section */}
          <motion.div
            ref={uploadRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isUploadInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Upload className="w-5 h-5" />
                  </motion.div>
                  <span>Upload Documents</span>
                </CardTitle>
                <CardDescription className="text-green-600/70 dark:text-green-400/70">
                  Upload your academic documents for verification
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Drag and Drop Zone */}
                <motion.div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  whileHover={{ scale: 1.02 }}
                  className={cn(
                    'relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300',
                    dragOver 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                      : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/10'
                  )}
                >
                  <motion.div
                    animate={dragOver ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                    className="flex flex-col items-center space-y-4"
                  >
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center"
                    >
                      <ArrowUp className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {dragOver ? 'Drop files here' : 'Drag & drop files here'}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        or click to browse files
                      </p>
                      
                      <Button
                        onClick={() => fileInputRef.current?.click()}
                        className="flex items-center space-x-2"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Choose Files</span>
                      </Button>
                    </div>
                  </motion.div>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                  />
                </motion.div>

                {/* Required Documents Grid */}
                <div className="mt-8">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Required Documents
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {requiredDocuments.map((doc, index) => {
                      const IconComponent = doc.icon;
                      const isUploaded = documents.some(d => d.type === doc.type);
                      const isVerified = documents.find(d => d.type === doc.type)?.status === 'verified';
                      
                      return (
                        <motion.div
                          key={doc.type}
                          initial={{ y: 20, opacity: 0 }}
                          animate={isUploadInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                          transition={{ delay: 0.1 * index }}
                          whileHover={{ y: -2, scale: 1.02 }}
                          onClick={() => handleUpload(doc.type)}
                          className={cn(
                            'p-4 rounded-xl border-2 cursor-pointer transition-all duration-200',
                            isVerified 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                              : isUploaded 
                                ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                                : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/10'
                          )}
                        >
                          <div className="flex items-center space-x-3">
                            <motion.div
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.5 }}
                              className={cn(
                                'p-2 rounded-lg',
                                isVerified 
                                  ? 'bg-green-500 text-white' 
                                  : isUploaded 
                                    ? 'bg-yellow-500 text-white'
                                    : 'bg-gray-500 text-white'
                              )}
                            >
                              <IconComponent className="w-5 h-5" />
                            </motion.div>
                            
                            <div className="flex-1">
                              <h5 className="font-medium text-gray-900 dark:text-white">
                                {doc.name}
                              </h5>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {isVerified ? 'Verified' : isUploaded ? 'Pending' : 'Required'}
                              </p>
                            </div>
                            
                            {isVerified && (
                              <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              >
                                <CheckCircle className="w-5 h-5 text-green-500" />
                              </motion.div>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Documents List */}
          <motion.div
            ref={documentsRef}
            initial={{ y: 20, opacity: 0 }}
            animate={isDocumentsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-800 dark:to-purple-900/20 border-0 shadow-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2 text-purple-600 dark:text-purple-400">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <FileText className="w-5 h-5" />
                      </motion.div>
                      <span>My Documents ({documents.length})</span>
                    </CardTitle>
                    <CardDescription className="text-purple-600/70 dark:text-purple-400/70">
                      Manage your uploaded documents
                    </CardDescription>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search documents..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="verified">Verified</option>
                      <option value="pending">Pending</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDocuments.map((doc, index) => {
                      const StatusIcon = getStatusIcon(doc.status);
                      const DocumentIcon = getDocumentIcon(doc.type);
                      
                      return (
                        <motion.div
                          key={doc.id}
                          initial={{ y: 20, opacity: 0 }}
                          animate={isDocumentsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                          transition={{ delay: 0.1 * index }}
                          whileHover={{ y: -4, scale: 1.02 }}
                          className="relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 group"
                        >
                          <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                className="p-3 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600"
                              >
                                <DocumentIcon className="w-6 h-6 text-white" />
                              </motion.div>
                              
                              <div className="flex items-center space-x-2">
                                <StatusIcon className={cn('w-5 h-5', getStatusColor(doc.status).split(' ')[0])} />
                                <Badge className={getStatusColor(doc.status)}>
                                  {doc.status}
                                </Badge>
                              </div>
                            </div>
                            
                            <div className="mb-4">
                              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">
                                {doc.name}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                {doc.description}
                              </p>
                              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
                                <span>{doc.size}</span>
                                <span>{formatDate(doc.uploadedAt)}</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleView(doc)}
                                className="flex-1"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDownload(doc)}
                                className="flex-1"
                              >
                                <Download className="w-4 h-4 mr-1" />
                                Download
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDelete(doc.id)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredDocuments.map((doc, index) => {
                      const StatusIcon = getStatusIcon(doc.status);
                      const DocumentIcon = getDocumentIcon(doc.type);
                      
                      return (
                        <motion.div
                          key={doc.id}
                          initial={{ x: -20, opacity: 0 }}
                          animate={isDocumentsInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                          transition={{ delay: 0.1 * index }}
                          className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-200 group"
                        >
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                            className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600"
                          >
                            <DocumentIcon className="w-5 h-5 text-white" />
                          </motion.div>
                          
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900 dark:text-white truncate">
                              {doc.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              {doc.description}
                            </p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-xs text-gray-500">{doc.size}</span>
                              <span className="text-xs text-gray-500">{formatDate(doc.uploadedAt)}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <StatusIcon className={cn('w-4 h-4', getStatusColor(doc.status).split(' ')[0])} />
                            <Badge className={getStatusColor(doc.status)}>
                              {doc.status}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleView(doc)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDownload(doc)}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(doc.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Upload Progress */}
          <AnimatePresence>
            {isUploading && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="fixed bottom-4 right-4 z-50"
              >
                <Card className="bg-blue-500 text-white shadow-xl">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Upload className="w-5 h-5" />
                      </motion.div>
                      <div className="flex-1">
                        <p className="font-medium">Uploading document...</p>
                        <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${uploadProgress}%` }}
                            className="h-2 bg-white rounded-full"
                          />
                        </div>
          </div>
        </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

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
                      <span className="font-medium">Document uploaded successfully!</span>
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