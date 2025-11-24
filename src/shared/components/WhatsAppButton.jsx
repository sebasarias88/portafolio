import React from 'react'
import { motion } from 'framer-motion'
import { FiPhone } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

const WhatsAppButton = ({ className = '', size = 'default' }) => {
  const { t } = useTranslation()
  
  const handleWhatsAppClick = () => {
    const phoneNumber = '573016611852'
    const message = encodeURIComponent(t('whatsapp.defaultMessage', 'Hola Sebastián! Me interesa tu trabajo como desarrollador.'))
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`
    window.open(whatsappUrl, '_blank')
  }

  const sizeClasses = {
    sm: 'p-2 text-sm',
    default: 'p-3 text-base',
    lg: 'p-4 text-lg'
  }

  return (
    <motion.button
      className={`${sizeClasses[size]} bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 ${className}`}
      onClick={handleWhatsAppClick}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      aria-label={t('whatsapp.ariaLabel', 'Contact via WhatsApp')}
    >
      <FiPhone className="w-5 h-5" />
      <span className="font-medium">{t('whatsapp.buttonText', 'WhatsApp')}</span>
    </motion.button>
  )
}

export default WhatsAppButton
