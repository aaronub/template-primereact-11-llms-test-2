import { useState } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Textarea } from 'primereact/textarea';
import { Checkbox } from 'primereact/checkbox';
import { RadioButton } from 'primereact/radiobutton';
import { Stepper } from 'primereact/stepper';
import { Switch } from 'primereact/switch';
import { Tag } from 'primereact/tag';
import { ProgressBar } from 'primereact/progressbar';
import { Message } from 'primereact/message';

export default function FormWorkflow() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    department: '',
    projectType: '',
    budget: '',
    timeline: '',
    description: '',
    features: [] as string[],
    priority: 'medium',
    notifications: true,
    agreeTerms: false
  });

  const departments = [
    { label: 'Engineering', value: 'engineering' },
    { label: 'Marketing', value: 'marketing' },
    { label: 'Sales', value: 'sales' },
    { label: 'Support', value: 'support' },
    { label: 'HR', value: 'hr' }
  ];

  const projectTypes = [
    { label: 'Web Application', value: 'web' },
    { label: 'Mobile App', value: 'mobile' },
    { label: 'Desktop Software', value: 'desktop' },
    { label: 'API Development', value: 'api' },
    { label: 'Other', value: 'other' }
  ];

  const budgetRanges = [
    { label: 'Under $10,000', value: 'under-10k' },
    { label: '$10,000 - $50,000', value: '10k-50k' },
    { label: '$50,000 - $100,000', value: '50k-100k' },
    { label: 'Over $100,000', value: 'over-100k' }
  ];

  const featureOptions = [
    'User Authentication',
    'Real-time Updates',
    'Data Analytics',
    'Payment Integration',
    'Third-party API',
    'Cloud Storage'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFeatureToggle = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const calculateProgress = () => {
    return ((activeStep + 1) / 4) * 100;
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 0:
        return formData.firstName && formData.lastName && formData.email;
      case 1:
        return formData.company && formData.department;
      case 2:
        return formData.projectType && formData.budget;
      case 3:
        return formData.agreeTerms;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (isStepValid(activeStep)) {
      setActiveStep(prev => Math.min(prev + 1, 3));
    }
  };

  const handlePrevious = () => {
    setActiveStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    if (isStepValid(activeStep)) {
      alert('Form submitted successfully!');
      console.log('Form Data:', formData);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-surface-900 dark:text-white">Form Workflow</h1>
        <p className="text-surface-600 dark:text-surface-400 mt-1">Complete the multi-step form to submit your request</p>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-surface-700 dark:text-surface-300">
            Progress: Step {activeStep + 1} of 4
          </span>
          <span className="text-sm text-surface-600 dark:text-surface-400">
            {Math.round(calculateProgress())}% Complete
          </span>
        </div>
        <ProgressBar value={calculateProgress()} showValue={false} />
      </div>

      <Card>
        <Card.Body>
          <Card.Content>
            <Stepper value={activeStep.toString()}>
              <Stepper.List>
                <Stepper.Step value="0">
                  <Stepper.Header>
                    <div className="flex items-center gap-2">
                      <i className="pi pi-user" />
                      <span className="font-semibold">Personal Info</span>
                    </div>
                  </Stepper.Header>
                  <Stepper.Separator />
                </Stepper.Step>

                <Stepper.Step value="1">
                  <Stepper.Header>
                    <div className="flex items-center gap-2">
                      <i className="pi pi-briefcase" />
                      <span className="font-semibold">Company Details</span>
                    </div>
                  </Stepper.Header>
                  <Stepper.Separator />
                </Stepper.Step>

                <Stepper.Step value="2">
                  <Stepper.Header>
                    <div className="flex items-center gap-2">
                      <i className="pi pi-file-edit" />
                      <span className="font-semibold">Project Info</span>
                    </div>
                  </Stepper.Header>
                  <Stepper.Separator />
                </Stepper.Step>

                <Stepper.Step value="3">
                  <Stepper.Header>
                    <div className="flex items-center gap-2">
                      <i className="pi pi-check-circle" />
                      <span className="font-semibold">Review & Submit</span>
                    </div>
                  </Stepper.Header>
                </Stepper.Step>
              </Stepper.List>
            </Stepper>

            <div className="mt-8">
              {activeStep === 0 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-surface-900 dark:text-white mb-4">
                    Personal Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                        First Name *
                      </label>
                      <InputText
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e: any) => handleInputChange('firstName', e.target.value)}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                        Last Name *
                      </label>
                      <InputText
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e: any) => handleInputChange('lastName', e.target.value)}
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                      Email Address *
                    </label>
                    <InputText
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e: any) => handleInputChange('email', e.target.value)}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                      Phone Number
                    </label>
                    <InputText
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e: any) => handleInputChange('phone', e.target.value)}
                      className="w-full"
                    />
                  </div>

                  {!isStepValid(0) && (
                    <Message severity="warn" text="Please fill in all required fields" />
                  )}
                </div>
              )}

              {activeStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-surface-900 dark:text-white mb-4">
                    Company Details
                  </h3>

                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                      Company Name *
                    </label>
                    <InputText
                      id="company"
                      value={formData.company}
                      onChange={(e: any) => handleInputChange('company', e.target.value)}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="position" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                      Job Position
                    </label>
                    <InputText
                      id="position"
                      value={formData.position}
                      onChange={(e: any) => handleInputChange('position', e.target.value)}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="department" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                      Department *
                    </label>
                    <select
                      id="department"
                      value={formData.department}
                      onChange={(e: any) => handleInputChange('department', e.target.value)}
                      className="w-full p-3 rounded-lg border border-surface-300 dark:border-surface-600 bg-white dark:bg-surface-900 text-surface-900 dark:text-white"
                    >
                      <option value="">Select Department</option>
                      {departments.map((dept) => (
                        <option key={dept.value} value={dept.value}>
                          {dept.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {!isStepValid(1) && (
                    <Message severity="warn" text="Please fill in all required fields" />
                  )}
                </div>
              )}

              {activeStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-surface-900 dark:text-white mb-4">
                    Project Information
                  </h3>

                  <div className="space-y-2">
                    <label htmlFor="projectType" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e: any) => handleInputChange('projectType', e.target.value)}
                      className="w-full p-3 rounded-lg border border-surface-300 dark:border-surface-600 bg-white dark:bg-surface-900 text-surface-900 dark:text-white"
                    >
                      <option value="">Select Project Type</option>
                      {projectTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="budget" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                      Budget Range *
                    </label>
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e: any) => handleInputChange('budget', e.target.value)}
                      className="w-full p-3 rounded-lg border border-surface-300 dark:border-surface-600 bg-white dark:bg-surface-900 text-surface-900 dark:text-white"
                    >
                      <option value="">Select Budget Range</option>
                      {budgetRanges.map((budget) => (
                        <option key={budget.value} value={budget.value}>
                          {budget.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="timeline" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                      Expected Timeline
                    </label>
                    <InputText
                      id="timeline"
                      value={formData.timeline}
                      onChange={(e: any) => handleInputChange('timeline', e.target.value)}
                      className="w-full"
                      placeholder="e.g., 3 months"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="description" className="text-sm font-semibold text-surface-700 dark:text-surface-300">
                      Project Description
                    </label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e: any) => handleInputChange('description', e.target.value)}
                      rows={5}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-surface-900 dark:text-white block mb-3">
                      Required Features
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {featureOptions.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <Checkbox
                            inputId={feature}
                            checked={formData.features.includes(feature)}
                            onChange={() => handleFeatureToggle(feature)}
                          />
                          <label htmlFor={feature} className="cursor-pointer text-surface-700 dark:text-surface-300">
                            {feature}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-surface-900 dark:text-white block mb-3">
                      Priority Level
                    </label>
                    <div className="flex gap-6">
                      {['low', 'medium', 'high'].map((priority) => (
                        <div key={priority} className="flex items-center gap-2">
                          <RadioButton
                            inputId={priority}
                            value={priority}
                            checked={formData.priority === priority}
                            onChange={(e: any) => handleInputChange('priority', e.value)}
                          />
                          <label htmlFor={priority} className="cursor-pointer capitalize text-surface-700 dark:text-surface-300">
                            {priority}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {!isStepValid(2) && (
                    <Message severity="warn" text="Please fill in all required fields" />
                  )}
                </div>
              )}

              {activeStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-surface-900 dark:text-white mb-4">
                    Review Your Information
                  </h3>

                  <div className="space-y-4">
                    <div className="bg-surface-50 dark:bg-surface-800 p-4 rounded-lg">
                      <h4 className="font-semibold text-surface-900 dark:text-white mb-3 flex items-center gap-2">
                        <i className="pi pi-user" />
                        Personal Information
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-surface-600 dark:text-surface-400">Name:</span>
                          <span className="ml-2 text-surface-900 dark:text-white">
                            {formData.firstName} {formData.lastName}
                          </span>
                        </div>
                        <div>
                          <span className="text-surface-600 dark:text-surface-400">Email:</span>
                          <span className="ml-2 text-surface-900 dark:text-white">{formData.email}</span>
                        </div>
                        {formData.phone && (
                          <div>
                            <span className="text-surface-600 dark:text-surface-400">Phone:</span>
                            <span className="ml-2 text-surface-900 dark:text-white">{formData.phone}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-surface-50 dark:bg-surface-800 p-4 rounded-lg">
                      <h4 className="font-semibold text-surface-900 dark:text-white mb-3 flex items-center gap-2">
                        <i className="pi pi-briefcase" />
                        Company Details
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-surface-600 dark:text-surface-400">Company:</span>
                          <span className="ml-2 text-surface-900 dark:text-white">{formData.company}</span>
                        </div>
                        <div>
                          <span className="text-surface-600 dark:text-surface-400">Department:</span>
                          <span className="ml-2 text-surface-900 dark:text-white">
                            {departments.find(d => d.value === formData.department)?.label}
                          </span>
                        </div>
                        {formData.position && (
                          <div>
                            <span className="text-surface-600 dark:text-surface-400">Position:</span>
                            <span className="ml-2 text-surface-900 dark:text-white">{formData.position}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-surface-50 dark:bg-surface-800 p-4 rounded-lg">
                      <h4 className="font-semibold text-surface-900 dark:text-white mb-3 flex items-center gap-2">
                        <i className="pi pi-file-edit" />
                        Project Information
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-surface-600 dark:text-surface-400">Type:</span>
                          <span className="ml-2 text-surface-900 dark:text-white">
                            {projectTypes.find(p => p.value === formData.projectType)?.label}
                          </span>
                        </div>
                        <div>
                          <span className="text-surface-600 dark:text-surface-400">Budget:</span>
                          <span className="ml-2 text-surface-900 dark:text-white">
                            {budgetRanges.find(b => b.value === formData.budget)?.label}
                          </span>
                        </div>
                        {formData.timeline && (
                          <div>
                            <span className="text-surface-600 dark:text-surface-400">Timeline:</span>
                            <span className="ml-2 text-surface-900 dark:text-white">{formData.timeline}</span>
                          </div>
                        )}
                        <div>
                          <span className="text-surface-600 dark:text-surface-400">Priority:</span>
                          <Tag
                            severity={formData.priority === 'high' ? 'danger' : formData.priority === 'medium' ? 'warn' : 'info'}
                            className="ml-2 capitalize"
                          >
                            {formData.priority}
                          </Tag>
                        </div>
                        {formData.features.length > 0 && (
                          <div>
                            <span className="text-surface-600 dark:text-surface-400">Features:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {formData.features.map((feature, index) => (
                                <Tag key={index} severity="info">{feature}</Tag>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <Switch
                      checked={formData.notifications}
                      onChange={(e: any) => handleInputChange('notifications', e.value)}
                    />
                    <label className="text-surface-900 dark:text-white">
                      Send me email notifications about project updates
                    </label>
                  </div>

                  <div className="flex items-start gap-3 p-4 border border-surface-200 dark:border-surface-700 rounded-lg">
                    <Checkbox
                      inputId="terms"
                      checked={formData.agreeTerms}
                      onChange={(e: any) => handleInputChange('agreeTerms', e.checked)}
                    />
                    <label htmlFor="terms" className="text-surface-700 dark:text-surface-300">
                      I agree to the terms and conditions and confirm that all information provided is accurate *
                    </label>
                  </div>

                  {!isStepValid(3) && (
                    <Message severity="error" text="You must agree to the terms and conditions to submit" />
                  )}
                </div>
              )}
            </div>

            <div className="flex justify-between mt-8 pt-6 border-t border-surface-200 dark:border-surface-700">
              <Button
                severity="secondary"
                onClick={handlePrevious}
                disabled={activeStep === 0}
              >
                <i className="pi pi-arrow-left" />
                Previous
              </Button>

              <div className="flex gap-2">
                {activeStep < 3 ? (
                  <Button
                    onClick={handleNext}
                    disabled={!isStepValid(activeStep)}
                  >
                    Next
                    <i className="pi pi-arrow-right" />
                  </Button>
                ) : (
                  <Button
                    severity="success"
                    onClick={handleSubmit}
                    disabled={!isStepValid(activeStep)}
                  >
                    <i className="pi pi-check" />
                    Submit
                  </Button>
                )}
              </div>
            </div>
          </Card.Content>
        </Card.Body>
      </Card>
    </div>
  );
}
