# 🌍 Internationalization (i18n) Implementation

## Overview

The portfolio now supports **multi-language functionality** with English and Spanish translations, making it accessible to a broader audience.

## Features Implemented

### ✅ Language Support
- **English (en)**: Default language
- **Spanish (es)**: Complete translation
- **Automatic detection**: Browser language preference
- **Persistent selection**: Saved in localStorage

### ✅ Language Selector Component
- **Visual indicator**: Globe icon with flag
- **Dropdown menu**: Easy language switching
- **Responsive design**: Works on all screen sizes
- **Dark mode support**: Consistent with theme

### ✅ Updated Social Links
- **GitHub**: https://github.com/sebasarias88
- **LinkedIn**: https://linkedin.com/in/sebastian-arias-741bab291
- **Twitter**: https://x.com/SebasArias88
- **Instagram**: https://www.instagram.com/sebasarias88/
- **Email**: sebasarias78@gmail.com

## Technical Implementation

### Dependencies
```bash
npm install react-i18next i18next i18next-browser-languagedetector
```

### File Structure
```
src/
├── i18n/
│   ├── index.js              # i18n configuration
│   └── locales/
│       ├── en.json           # English translations
│       └── es.json           # Spanish translations
├── shared/
│   └── components/
│       └── LanguageSelector.jsx  # Language selector component
└── features/
    └── navigation/
        └── Navigation.jsx    # Updated with language selector
```

### Usage in Components

```jsx
import { useTranslation } from 'react-i18next';

const MyComponent = () => {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('hero.title')}</h1>
      <p>{t('hero.subtitle')}</p>
    </div>
  );
};
```

## Translation Keys

### Navigation
- `navigation.home` - Home/Inicio
- `navigation.about` - About/Acerca de
- `navigation.skills` - Skills/Habilidades
- `navigation.projects` - Projects/Proyectos
- `navigation.contact` - Contact/Contacto

### Hero Section
- `hero.title` - I'm a React Specialist/Soy Especialista en React
- `hero.subtitle` - Description in both languages
- `hero.viewWork` - View My Work/Ver Mi Trabajo
- `hero.downloadCV` - Download CV/Descargar CV

### About Section
- `about.title` - About Me/Acerca de Mí
- `about.subtitle` - Get to know me better/Conoce más sobre mí
- `about.description` - Full description in both languages

### Skills Section
- `skills.title` - Skills & Expertise/Habilidades y Experiencia
- `skills.subtitle` - My technical skills and knowledge
- `skills.frontend` - Frontend
- `skills.backend` - Backend
- `skills.database` - Database/Base de Datos
- `skills.tools` - Tools & Others/Herramientas y Otros

### Projects Section
- `projects.title` - My Projects/Mis Proyectos
- `projects.subtitle` - Some of my recent work
- `projects.viewProject` - View Project/Ver Proyecto
- `projects.viewCode` - View Code/Ver Código
- `projects.all` - All/Todos
- `projects.web` - Web
- `projects.mobile` - Mobile/Móvil
- `projects.design` - Design/Diseño

### Contact Section
- `contact.title` - Get In Touch/Ponte en Contacto
- `contact.subtitle` - Let's work together/Trabajemos juntos
- `contact.description` - Contact description
- `contact.name` - Name/Nombre
- `contact.email` - Email/Correo
- `contact.subject` - Subject/Asunto
- `contact.message` - Message/Mensaje
- `contact.sendMessage` - Send Message/Enviar Mensaje
- `contact.sending` - Sending.../Enviando...
- `contact.success` - Success message
- `contact.error` - Error message
- `contact.contactInfo` - Contact Information/Información de Contacto
- `contact.location` - Location/Ubicación
- `contact.phone` - Phone/Teléfono

### Common Elements
- `common.loading` - Loading.../Cargando...
- `common.error` - Something went wrong/Algo salió mal
- `common.tryAgain` - Try Again/Intentar de Nuevo
- `common.refresh` - Refresh Page/Actualizar Página
- `common.close` - Close/Cerrar
- `common.menu` - Menu/Menú
- `common.navigation` - Navigation/Navegación

### Footer
- `footer.copyright` - All rights reserved./Todos los derechos reservados.
- `footer.madeWith` - Made with ❤️ by/Hecho con ❤️ por

### Portfolio Info
- `portfolio.name` - Sebastián Arias
- `portfolio.title` - Full Stack Developer/Desarrollador Full Stack
- `portfolio.location` - Colombia
- `portfolio.description` - Description in both languages
- `portfolio.keywords` - Keywords in both languages

## Adding New Languages

To add a new language (e.g., French):

1. **Create translation file**:
```bash
src/i18n/locales/fr.json
```

2. **Add to i18n configuration**:
```jsx
// src/i18n/index.js
import frTranslations from './locales/fr.json'

const resources = {
  en: { translation: enTranslations },
  es: { translation: esTranslations },
  fr: { translation: frTranslations }  // Add this
}
```

3. **Update LanguageSelector component**:
```jsx
const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇨🇴' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' }  // Add this
]
```

## Best Practices

### Translation Keys
- Use **descriptive names**: `hero.title` instead of `title`
- Use **nested structure**: Group related translations
- Use **consistent naming**: Follow established patterns

### Fallback Values
```jsx
// Provide fallback for missing translations
{t('new.key', 'Default text')}
```

### Dynamic Content
```jsx
// For dynamic content with variables
{t('welcome.message', { name: userName })}
```

### Pluralization
```jsx
// For plural forms
{t('items.count', { count: itemCount })}
```

## Testing

### Manual Testing
1. **Language switching**: Test all language options
2. **Persistence**: Verify language selection is saved
3. **Responsive design**: Test on mobile devices
4. **Dark mode**: Verify consistency across themes

### Automated Testing
```bash
# Run tests with i18n
npm run test:run
```

## Performance Considerations

- **Lazy loading**: Translations are loaded on demand
- **Caching**: Language selection is cached in localStorage
- **Bundle size**: Minimal impact on overall bundle size
- **SEO**: Proper language attributes for search engines

## Future Enhancements

- **RTL support**: For languages like Arabic
- **Number formatting**: Locale-specific number formats
- **Date formatting**: Locale-specific date formats
- **Currency formatting**: For international projects
- **Accessibility**: Screen reader support for language switching
