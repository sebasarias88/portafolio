import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../../shared/config/emailjs';

export const useContactForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null

  // Validation functions
  const validateField = (name, value) => {
    switch (name) {
      case 'name': {
        if (!value.trim()) return t('contact.errors.nameRequired', 'Name is required');
        if (value.trim().length < 2) return t('contact.errors.nameMinLength', 'Name must be at least 2 characters');
        return '';
      }
      
      case 'email': {
        if (!value.trim()) return t('contact.errors.emailRequired', 'Email is required');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return t('contact.errors.emailInvalid', 'Please enter a valid email address');
        return '';
      }
      
      case 'subject': {
        if (!value.trim()) return t('contact.errors.subjectRequired', 'Subject is required');
        if (value.trim().length < 5) return t('contact.errors.subjectMinLength', 'Subject must be at least 5 characters');
        return '';
      }
      
      case 'message': {
        if (!value.trim()) return t('contact.errors.messageRequired', 'Message is required');
        if (value.trim().length < 10) return t('contact.errors.messageMinLength', 'Message must be at least 10 characters');
        return '';
      }
      
      default:
        return '';
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle input blur (validate on blur)
  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  // Validate entire form
  const validateForm = () => {
    const newErrors = {};
    
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Initialize EmailJS with public key
      emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
      
      // Prepare template parameters
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_email: 'sebasarias78@gmail.com', // Your email address
      };

      // Send email using EmailJS
      const response = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams
      );

      console.log('Email sent successfully!', response.status, response.text);
      
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
        setSubmitStatus(null);
      }, 3000);
      
    } catch (error) {
      console.error('Email sending error:', error);
      
      // Check if it's a configuration error
      if (
        EMAILJS_CONFIG.SERVICE_ID === 'your_service_id' ||
        EMAILJS_CONFIG.TEMPLATE_ID === 'your_template_id' ||
        EMAILJS_CONFIG.PUBLIC_KEY === 'your_public_key'
      ) {
        console.error('EmailJS not configured. Please set up your EmailJS credentials in .env file');
        setSubmitStatus('error');
      } else {
        setSubmitStatus('error');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setErrors({});
    setSubmitStatus(null);
  };

  return {
    formData,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm
  };
};
