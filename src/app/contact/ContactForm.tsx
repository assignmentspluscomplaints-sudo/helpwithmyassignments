// src/app/contact/ContactForm.tsx
'use client';

import React, { useState } from 'react';
import styles from './contact.module.css';

const WEB3FORMS_ACCESS_KEY = 'e9c615c5-d640-4bc4-9af7-23f8bc824888';

interface FormDataState {
  fullName: string;
  email: string;
  phone: string;
  studentId: string;
  university: string;
  course: string;
  projectType: string;
  projectTitle: string;
  deadline: string;
  wordCount: string;
  citationStyle: string;
  description: string;
}

interface FormErrors {
  [key: string]: string;
}

const INITIAL_FORM_DATA: FormDataState = {
  fullName: '',
  email: '',
  phone: '',
  studentId: '',
  university: '',
  course: '',
  projectType: '',
  projectTitle: '',
  deadline: '',
  wordCount: '',
  citationStyle: '',
  description: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormDataState>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const projectTypes = [
    'Essay',
    'Research Paper',
    'Dissertation',
    'Thesis',
    'Case Study',
    'Lab Report',
    'Programming Assignment',
    'Mathematics Problem',
    'Business Plan',
    'Presentation',
    'Other',
  ];

  const citationStyles = [
    'APA 7th',
    'MLA 9th',
    'Chicago/Turabian',
    'Harvard',
    'IEEE',
    'Vancouver',
    'OSCOLA',
    'Other',
  ];

  const universities = [
    'Harvard University',
    'Stanford University',
    'MIT',
    'University of Oxford',
    'University of Cambridge',
    'Yale University',
    'Princeton University',
    'Columbia University',
    'University of Toronto',
    'University of Melbourne',
    'Other',
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.university) {
      newErrors.university = 'Please select your university';
    }

    if (!formData.projectType) {
      newErrors.projectType = 'Please select project type';
    }

    if (!formData.projectTitle.trim()) {
      newErrors.projectTitle = 'Project title is required';
    }

    if (!formData.deadline) {
      newErrors.deadline = 'Deadline is required';
    } else {
      const selectedDate = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.deadline = 'Deadline cannot be in the past';
      }
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Project description is required';
    } else if (formData.description.trim().length < 50) {
      newErrors.description = 'Please provide a more detailed description (minimum 50 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      setSubmitStatus({
        type: 'error',
        message: 'Please fill in all required fields correctly.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const payload = new FormData();
      payload.append('access_key', WEB3FORMS_ACCESS_KEY);
      payload.append('subject', `New Project Submission: ${formData.projectTitle}`);
      payload.append('from_name', formData.fullName);
      payload.append('replyto', formData.email);
      payload.append('Full Name', formData.fullName);
      payload.append('Email', formData.email);
      payload.append('Phone', formData.phone);
      payload.append('Student ID', formData.studentId || 'Not provided');
      payload.append('University', formData.university);
      payload.append('Course/Program', formData.course || 'Not provided');
      payload.append('Project Type', formData.projectType);
      payload.append('Project Title', formData.projectTitle);
      payload.append('Deadline', formData.deadline);
      payload.append('Word Count', formData.wordCount || 'Not specified');
      payload.append('Citation Style', formData.citationStyle || 'Not specified');
      payload.append('Project Description', formData.description);
      payload.append('Submitted At', new Date().toISOString());

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Success! Your project request has been sent. Our team will get back to you shortly.',
        });
        setFormData(INITIAL_FORM_DATA);
        setErrors({});
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.message || 'There was an error submitting your request. Please try again.',
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Something went wrong while sending your request. Please try again or email us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={styles.form}
      toolname="submit_assignment_inquiry"
      tooldescription="Submit an assignment help project inquiry with subject, deadline, word count, citation style, and project description."
    >
      {/* Hidden Web3Forms access key */}
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />

      {/* Personal Information Section */}
      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>Personal Information</h3>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="fullName" className={styles.label}>
              Full Name <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className={`${styles.input} ${errors.fullName ? styles.inputError : ''}`}
              placeholder="John Doe"
            />
            {errors.fullName && <span className={styles.errorMessage}>{errors.fullName}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Email Address <span className={styles.required}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
              placeholder="john@university.edu"
            />
            {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone" className={styles.label}>
              Phone Number <span className={styles.required}>*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
              placeholder="+1 (555) 000-0000"
            />
            {errors.phone && <span className={styles.errorMessage}>{errors.phone}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="studentId" className={styles.label}>
              Student ID
            </label>
            <input
              type="text"
              id="studentId"
              name="studentId"
              value={formData.studentId}
              onChange={handleInputChange}
              className={styles.input}
              placeholder="Optional"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="university" className={styles.label}>
              University/Institution <span className={styles.required}>*</span>
            </label>
            <select
              id="university"
              name="university"
              value={formData.university}
              onChange={handleInputChange}
              className={`${styles.select} ${errors.university ? styles.inputError : ''}`}
            >
              <option value="">Select your university</option>
              {universities.map((uni) => (
                <option key={uni} value={uni}>{uni}</option>
              ))}
            </select>
            {errors.university && <span className={styles.errorMessage}>{errors.university}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="course" className={styles.label}>
              Course/Program
            </label>
            <input
              type="text"
              id="course"
              name="course"
              value={formData.course}
              onChange={handleInputChange}
              className={styles.input}
              placeholder="e.g., Computer Science, Year 3"
            />
          </div>
        </div>
      </div>

      {/* Project Details Section */}
      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>Project Details</h3>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="projectType" className={styles.label}>
              Project Type <span className={styles.required}>*</span>
            </label>
            <select
              id="projectType"
              name="projectType"
              value={formData.projectType}
              onChange={handleInputChange}
              className={`${styles.select} ${errors.projectType ? styles.inputError : ''}`}
            >
              <option value="">Select project type</option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.projectType && <span className={styles.errorMessage}>{errors.projectType}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="projectTitle" className={styles.label}>
              Project Title <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="projectTitle"
              name="projectTitle"
              value={formData.projectTitle}
              onChange={handleInputChange}
              className={`${styles.input} ${errors.projectTitle ? styles.inputError : ''}`}
              placeholder="e.g., Impact of AI on Healthcare"
            />
            {errors.projectTitle && <span className={styles.errorMessage}>{errors.projectTitle}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="deadline" className={styles.label}>
              Deadline <span className={styles.required}>*</span>
            </label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={formData.deadline}
              onChange={handleInputChange}
              className={`${styles.input} ${errors.deadline ? styles.inputError : ''}`}
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.deadline && <span className={styles.errorMessage}>{errors.deadline}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="wordCount" className={styles.label}>
              Word Count
            </label>
            <input
              type="text"
              id="wordCount"
              name="wordCount"
              value={formData.wordCount}
              onChange={handleInputChange}
              className={styles.input}
              placeholder="e.g., 2500 words"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="citationStyle" className={styles.label}>
              Citation Style
            </label>
            <select
              id="citationStyle"
              name="citationStyle"
              value={formData.citationStyle}
              onChange={handleInputChange}
              className={styles.select}
            >
              <option value="">Select citation style</option>
              {citationStyles.map((style) => (
                <option key={style} value={style}>{style}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.label}>
            Project Description <span className={styles.required}>*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={6}
            className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
            placeholder="Please provide detailed information about your project, including specific requirements, guidelines, and any additional instructions..."
          />
          {errors.description && <span className={styles.errorMessage}>{errors.description}</span>}
          <span className={styles.hint}>
            Minimum 50 characters. {formData.description.length}/50
          </span>
        </div>
      </div>

      {/* Submit Status */}
      {submitStatus.type && (
        <div className={`${styles.statusMessage} ${styles[submitStatus.type]}`}>
          {submitStatus.type === 'success' ? '✓' : '⚠'} {submitStatus.message}
        </div>
      )}

      {/* Submit Button */}
      <div className={styles.formActions}>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLg}`}
        >
          {isSubmitting ? (
            <>
              <span className={styles.spinner}></span>
              Sending...
            </>
          ) : (
            <>
              <span>📧</span>
              Submit Project Request
            </>
          )}
        </button>
        <p className={styles.formNote}>
          By submitting this form, you agree to our{' '}
          <a href="/terms" className={styles.link}>Terms of Service</a> and{' '}
          <a href="/privacy-policy" className={styles.link}>Privacy Policy</a>.
          Your information will be sent securely to{' '}
          <strong>help@helpwithmyassignments.com</strong>
        </p>
      </div>
    </form>
  );
}
