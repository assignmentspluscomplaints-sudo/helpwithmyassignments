// src/app/contact/ContactForm.tsx
'use client';

import React, { useState } from 'react';
import styles from './contact.module.css';

const WEB3FORMS_ACCESS_KEY = 'e9c615c5-d640-4bc4-9af7-23f8bc824888';

interface FormDataState {
  fullName: string;
  email: string;
  phone: string;
  assignmentType: string;
  deadline: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

const INITIAL_FORM_DATA: FormDataState = {
  fullName: '',
  email: '',
  phone: '',
  assignmentType: '',
  deadline: '',
  message: '',
};

const ASSIGNMENT_TYPES = [
  'Online Tutoring & Study Guidance',
  'Essay Feedback & Proofreading',
  'Referencing Help (AGLC / APA 7 / Harvard)',
  'Law Study Support',
  'Nursing Study Support',
  'MBA / Business Case Study',
  'Programming / IT Support',
  'Dissertation / Research Paper',
  'PPT Presentation',
  'Other',
];

export default function ContactForm() {
  const [formData, setFormData] = useState<FormDataState>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.assignmentType) {
      newErrors.assignmentType = 'Please choose a support type';
    }
    if (!formData.deadline) {
      newErrors.deadline = 'Please select your deadline';
    } else {
      const selected = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        newErrors.deadline = 'Deadline cannot be in the past';
      }
    }
    if (!formData.message.trim() || formData.message.trim().length < 20) {
      newErrors.message = 'Please share a brief note (at least 20 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      setSubmitStatus({
        type: 'error',
        message: 'Please complete all 6 required fields.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const payload = new FormData();
      payload.append('access_key', WEB3FORMS_ACCESS_KEY);
      payload.append('subject', `New Enquiry: ${formData.assignmentType} — ${formData.fullName}`);
      payload.append('from_name', formData.fullName);
      payload.append('replyto', formData.email);
      payload.append('Full Name', formData.fullName);
      payload.append('Email', formData.email);
      payload.append('Phone', formData.phone);
      payload.append('Support Type', formData.assignmentType);
      payload.append('Deadline', formData.deadline);
      payload.append('Message', formData.message);
      payload.append('Submitted At', new Date().toISOString());

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you! Your request has been sent. Our team will reply shortly.',
        });
        setFormData(INITIAL_FORM_DATA);
        setErrors({});
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.message || 'Could not send your request. Please try again.',
        });
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please try again or email help@helpwithmyassignments.com.',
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
      tooldescription="Submit a quick 6-field academic support inquiry with name, email, phone, support type, deadline, and message."
    >
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />

      <div className={styles.formGrid}>
        {/* 1. Full Name */}
        <div className={styles.formGroup}>
          <label htmlFor="fullName" className={styles.label}>
            1. Full Name <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            className={`${styles.input} ${errors.fullName ? styles.inputError : ''}`}
            placeholder="Your full name"
            autoComplete="name"
          />
          {errors.fullName && <span className={styles.errorMessage}>{errors.fullName}</span>}
        </div>

        {/* 2. Email Address */}
        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            2. Email Address <span className={styles.required}>*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            placeholder="you@university.edu"
            autoComplete="email"
          />
          {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
        </div>

        {/* 3. Phone Number */}
        <div className={styles.formGroup}>
          <label htmlFor="phone" className={styles.label}>
            3. Phone / WhatsApp <span className={styles.required}>*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
            placeholder="+61 400 000 000"
            autoComplete="tel"
          />
          {errors.phone && <span className={styles.errorMessage}>{errors.phone}</span>}
        </div>

        {/* 4. Support / Assignment Type */}
        <div className={styles.formGroup}>
          <label htmlFor="assignmentType" className={styles.label}>
            4. Support Type <span className={styles.required}>*</span>
          </label>
          <select
            id="assignmentType"
            name="assignmentType"
            value={formData.assignmentType}
            onChange={handleInputChange}
            className={`${styles.select} ${errors.assignmentType ? styles.inputError : ''}`}
          >
            <option value="">Select support type</option>
            {ASSIGNMENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.assignmentType && (
            <span className={styles.errorMessage}>{errors.assignmentType}</span>
          )}
        </div>

        {/* 5. Deadline */}
        <div className={`${styles.formGroup} ${styles.fullWidth}`}>
          <label htmlFor="deadline" className={styles.label}>
            5. Deadline <span className={styles.required}>*</span>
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

        {/* 6. Message / Project Details */}
        <div className={`${styles.formGroup} ${styles.fullWidth}`}>
          <label htmlFor="message" className={styles.label}>
            6. How Can We Help? <span className={styles.required}>*</span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows={4}
            className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
            placeholder="Briefly describe your subject, topic, word count or slide count, referencing style, and what kind of guidance or feedback you need..."
          />
          {errors.message && <span className={styles.errorMessage}>{errors.message}</span>}
          <span className={styles.hint}>
            Minimum 20 characters ({formData.message.length}/20)
          </span>
        </div>
      </div>

      {submitStatus.type && (
        <div className={`${styles.statusMessage} ${styles[submitStatus.type]}`}>
          {submitStatus.type === 'success' ? '✓' : '⚠'} {submitStatus.message}
        </div>
      )}

      <div className={styles.formActions}>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLg}`}
        >
          {isSubmitting ? (
            <>
              <span className={styles.spinner} />
              Sending...
            </>
          ) : (
            'Send Request →'
          )}
        </button>
        <p className={styles.formNote}>
          By submitting, you agree to our{' '}
          <a href="/terms" className={styles.link}>Terms of Service</a> and{' '}
          <a href="/privacy-policy" className={styles.link}>Privacy Policy</a>.
          Academic support enquiries are sent securely to{' '}
          <strong>help@helpwithmyassignments.com</strong>.
        </p>
      </div>
    </form>
  );
}
