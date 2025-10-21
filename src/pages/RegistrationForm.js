import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  BookOpen, 
  Building, 
  FileText, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Save,
  Send,
  AlertCircle,
  Info,
  GraduationCap,
  Briefcase,
  Globe,
  Users,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Stepper from '../components/ui/Stepper';
import Navigation from '../components/Navigation';
import { cn } from '../lib/utils';

export default function RegistrationForm() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDraftSaving, setIsDraftSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    nationality: '',
    
    // Academic Information
    thesisTopic: '',
    thesisSubject: '',
    researchField: '',
    previousDegree: '',
    previousInstitution: '',
    graduationYear: '',
    
    // Laboratory Information
    laboratoryName: '',
    laboratoryAddress: '',
    supervisorName: '',
    supervisorEmail: '',
    supervisorPhone: '',
    collaborationType: 'FULL_TIME',
    
    // Additional Information
    motivation: '',
    researchGoals: '',
    expectedDuration: '',
    fundingSource: '',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState({});

  const steps = [
    {
      id: 'personal',
      title: 'Personal Information',
      description: 'Your basic details',
      icon: User
    },
    {
      id: 'academic',
      title: 'Academic Background',
      description: 'Your educational history',
      icon: GraduationCap
    },
    {
      id: 'research',
      title: 'Research Details',
      description: 'Your research proposal',
      icon: BookOpen
    },
    {
      id: 'laboratory',
      title: 'Laboratory Information',
      description: 'Supervisor and lab details',
      icon: Building
    },
    {
      id: 'additional',
      title: 'Additional Information',
      description: 'Motivation and goals',
      icon: FileText
    },
    {
      id: 'review',
      title: 'Review & Submit',
      description: 'Final review',
      icon: CheckCircle
    }
  ];

  const collaborationTypes = [
    { value: 'FULL_TIME', label: 'Full-time', icon: Briefcase, description: 'Full-time research' },
    { value: 'PART_TIME', label: 'Part-time', icon: Clock, description: 'Part-time research' },
    { value: 'INDUSTRIAL', label: 'Industrial Collaboration', icon: Building, description: 'Industry partnership' },
    { value: 'INTERNATIONAL', label: 'International Collaboration', icon: Globe, description: 'International research' }
  ];

  const validateStep = (stepIndex) => {
    const newErrors = {};
    
    switch (stepIndex) {
      case 0: // Personal Information
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
        if (!formData.nationality.trim()) newErrors.nationality = 'Nationality is required';
        break;
        
      case 1: // Academic Information
        if (!formData.previousDegree.trim()) newErrors.previousDegree = 'Previous degree is required';
        if (!formData.previousInstitution.trim()) newErrors.previousInstitution = 'Previous institution is required';
        if (!formData.graduationYear) newErrors.graduationYear = 'Graduation year is required';
        break;
        
      case 2: // Research Details
        if (!formData.thesisTopic.trim()) newErrors.thesisTopic = 'Thesis topic is required';
        if (!formData.thesisSubject.trim()) newErrors.thesisSubject = 'Thesis subject is required';
        if (!formData.researchField.trim()) newErrors.researchField = 'Research field is required';
        break;
        
      case 3: // Laboratory Information
        if (!formData.laboratoryName.trim()) newErrors.laboratoryName = 'Laboratory name is required';
        if (!formData.supervisorName.trim()) newErrors.supervisorName = 'Supervisor name is required';
        if (!formData.supervisorEmail.trim()) newErrors.supervisorEmail = 'Supervisor email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.supervisorEmail)) newErrors.supervisorEmail = 'Invalid email format';
        break;
        
      case 4: // Additional Information
        if (!formData.motivation.trim()) newErrors.motivation = 'Motivation is required';
        if (!formData.researchGoals.trim()) newErrors.researchGoals = 'Research goals are required';
        if (!formData.expectedDuration.trim()) newErrors.expectedDuration = 'Expected duration is required';
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleStepClick = (stepIndex) => {
    if (stepIndex <= currentStep) {
      setCurrentStep(stepIndex);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSaveDraft = async () => {
    setIsDraftSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsDraftSaving(false);
    // Show success message
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Redirect after success
    setTimeout(() => {
      navigate('/student/dashboard');
    }, 2000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Personal Information
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="First Name"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                error={errors.firstName}
                icon={User}
                required
              />
              <Input
                label="Last Name"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                error={errors.lastName}
                icon={User}
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={errors.email}
                required
              />
              <Input
                label="Phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                error={errors.phone}
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Date of Birth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                error={errors.dateOfBirth}
                required
              />
              <Input
                label="Nationality"
                value={formData.nationality}
                onChange={(e) => handleInputChange('nationality', e.target.value)}
                error={errors.nationality}
                required
              />
            </div>
          </div>
        );

      case 1: // Academic Information
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Previous Degree"
                value={formData.previousDegree}
                onChange={(e) => handleInputChange('previousDegree', e.target.value)}
                error={errors.previousDegree}
                icon={GraduationCap}
                required
              />
              <Input
                label="Previous Institution"
                value={formData.previousInstitution}
                onChange={(e) => handleInputChange('previousInstitution', e.target.value)}
                error={errors.previousInstitution}
                icon={Building}
                required
              />
            </div>
            
            <Input
              label="Graduation Year"
              type="number"
              value={formData.graduationYear}
              onChange={(e) => handleInputChange('graduationYear', e.target.value)}
              error={errors.graduationYear}
              required
            />
          </div>
        );

      case 2: // Research Details
        return (
          <div className="space-y-6">
            <Input
              label="Thesis Topic"
              value={formData.thesisTopic}
              onChange={(e) => handleInputChange('thesisTopic', e.target.value)}
              error={errors.thesisTopic}
              icon={BookOpen}
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Thesis Subject *
              </label>
              <textarea
                rows={5}
                value={formData.thesisSubject}
                onChange={(e) => handleInputChange('thesisSubject', e.target.value)}
                className={cn(
                  'w-full px-3 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
                  errors.thesisSubject 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500 bg-white dark:bg-gray-800 dark:border-gray-600 dark:text-white'
                )}
                placeholder="Describe your thesis subject in detail"
                required
              />
              {errors.thesisSubject && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.thesisSubject}
                </p>
              )}
            </div>
            
            <Input
              label="Research Field"
              value={formData.researchField}
              onChange={(e) => handleInputChange('researchField', e.target.value)}
              error={errors.researchField}
              required
            />
          </div>
        );

      case 3: // Laboratory Information
        return (
          <div className="space-y-6">
            <Input
              label="Laboratory Name"
              value={formData.laboratoryName}
              onChange={(e) => handleInputChange('laboratoryName', e.target.value)}
              error={errors.laboratoryName}
              icon={Building}
              required
            />
            
            <Input
              label="Laboratory Address"
              value={formData.laboratoryAddress}
              onChange={(e) => handleInputChange('laboratoryAddress', e.target.value)}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Supervisor Name"
                value={formData.supervisorName}
                onChange={(e) => handleInputChange('supervisorName', e.target.value)}
                error={errors.supervisorName}
                icon={User}
                required
              />
              <Input
                label="Supervisor Email"
                type="email"
                value={formData.supervisorEmail}
                onChange={(e) => handleInputChange('supervisorEmail', e.target.value)}
                error={errors.supervisorEmail}
                required
              />
            </div>
            
            <Input
              label="Supervisor Phone"
              type="tel"
              value={formData.supervisorPhone}
              onChange={(e) => handleInputChange('supervisorPhone', e.target.value)}
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Collaboration Type *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {collaborationTypes.map((type) => (
                  <motion.button
                    key={type.value}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleInputChange('collaborationType', type.value)}
                    className={cn(
                      'p-4 rounded-lg border-2 transition-all duration-200 text-left',
                      formData.collaborationType === type.value
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 hover:border-gray-300 dark:border-gray-600'
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <type.icon className="w-5 h-5 text-primary-600" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {type.label}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {type.description}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        );

      case 4: // Additional Information
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Motivation *
              </label>
              <textarea
                rows={4}
                value={formData.motivation}
                onChange={(e) => handleInputChange('motivation', e.target.value)}
                className={cn(
                  'w-full px-3 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
                  errors.motivation 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500 bg-white dark:bg-gray-800 dark:border-gray-600 dark:text-white'
                )}
                placeholder="Why do you want to pursue this PhD?"
                required
              />
              {errors.motivation && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.motivation}
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Research Goals *
              </label>
              <textarea
                rows={4}
                value={formData.researchGoals}
                onChange={(e) => handleInputChange('researchGoals', e.target.value)}
                className={cn(
                  'w-full px-3 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
                  errors.researchGoals 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500 bg-white dark:bg-gray-800 dark:border-gray-600 dark:text-white'
                )}
                placeholder="What are your research objectives?"
                required
              />
              {errors.researchGoals && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.researchGoals}
                </p>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Expected Duration"
                value={formData.expectedDuration}
                onChange={(e) => handleInputChange('expectedDuration', e.target.value)}
                error={errors.expectedDuration}
                placeholder="e.g., 3 years"
                required
              />
              <Input
                label="Funding Source"
                value={formData.fundingSource}
                onChange={(e) => handleInputChange('fundingSource', e.target.value)}
                placeholder="e.g., University scholarship, External funding"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Additional Information
              </label>
              <textarea
                rows={3}
                value={formData.additionalInfo}
                onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                className="w-full px-3 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-primary-500 bg-white dark:bg-gray-800 dark:border-gray-600 dark:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
                placeholder="Any additional information you'd like to share"
              />
            </div>
          </div>
        );

      case 5: // Review & Submit
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-start space-x-3">
                <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-blue-900 dark:text-blue-100">
                    Review Your Information
                  </h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    Please review all the information below before submitting your registration.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>Phone:</strong> {formData.phone}</p>
                  <p><strong>Nationality:</strong> {formData.nationality}</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Academic Background</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p><strong>Previous Degree:</strong> {formData.previousDegree}</p>
                  <p><strong>Institution:</strong> {formData.previousInstitution}</p>
                  <p><strong>Graduation Year:</strong> {formData.graduationYear}</p>
                </CardContent>
              </Card>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Research Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><strong>Thesis Topic:</strong> {formData.thesisTopic}</p>
                <p><strong>Research Field:</strong> {formData.researchField}</p>
                <p><strong>Laboratory:</strong> {formData.laboratoryName}</p>
                <p><strong>Supervisor:</strong> {formData.supervisorName}</p>
                <p><strong>Collaboration Type:</strong> {collaborationTypes.find(t => t.value === formData.collaborationType)?.label}</p>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-600" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Registration Submitted Successfully!
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your registration has been submitted and is under review.
          </p>
          <Button onClick={() => navigate('/student/dashboard')}>
            Return to Dashboard
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={cn('min-h-screen transition-colors duration-300', darkMode ? 'dark bg-gray-900' : 'bg-gray-50')}>
      <Navigation userType="student" darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="lg:ml-64">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              PhD Registration
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Complete your PhD registration in a few simple steps
            </p>
          </motion.div>

          {/* Progress Stepper */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Stepper
              steps={steps}
              currentStep={currentStep}
              onStepClick={handleStepClick}
            />
          </motion.div>

          {/* Form Content */}
          <motion.div
            key={currentStep}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  {React.createElement(steps[currentStep].icon, { className: "w-5 h-5 text-primary-600" })}
                  <span>{steps[currentStep].title}</span>
                </CardTitle>
                <CardDescription>
                  {steps[currentStep].description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {renderStepContent()}
              </CardContent>
            </Card>
          </motion.div>

          {/* Navigation Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex justify-between items-center mt-8"
          >
            <div className="flex space-x-4">
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </Button>
              )}
              
              <Button
                variant="secondary"
                onClick={handleSaveDraft}
                loading={isDraftSaving}
                className="flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Draft</span>
              </Button>
            </div>

            <div className="flex space-x-4">
              {currentStep < steps.length - 1 ? (
                <Button
                  onClick={handleNext}
                  className="flex items-center space-x-2"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  loading={isSubmitting}
                  className="flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Registration</span>
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}