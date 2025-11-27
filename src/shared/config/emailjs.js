// EmailJS Configuration
// To set up EmailJS:
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Create an Email Service (Gmail, Outlook, etc.)
// 3. Create an Email Template
// 4. Get your Public Key (User ID)
// 5. Replace the values below with your actual credentials

export const EMAILJS_CONFIG = {
  // Your EmailJS Service ID (e.g., 'service_xxxxx')
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id',
  
  // Your EmailJS Template ID (e.g., 'template_xxxxx')
  TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id',
  
  // Your EmailJS Public Key / User ID (e.g., 'xxxxxxxxxxxxx')
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key'
};

// EmailJS Template Variables (these will be sent to your template):
// - from_name: User's name
// - from_email: User's email
// - subject: Email subject
// - message: Email message

