import React, { Suspense, lazy } from 'react'
import { ErrorBoundary, LoadingSpinner } from './shared/components'
import { Navigation } from './features/navigation'
import { ThemeProvider } from './shared/context/ThemeContext'
import { useTranslation } from 'react-i18next'
import './i18n'
import './App.css'

// Lazy load components for better performance
const HeroSection = lazy(() => import('./features/hero').then(module => ({ default: module.HeroSection })));
const AboutSection = lazy(() => import('./features/about').then(module => ({ default: module.AboutSection })));
const SkillsSection = lazy(() => import('./features/skills').then(module => ({ default: module.SkillsSection })));
const ProjectsSection = lazy(() => import('./features/projects').then(module => ({ default: module.ProjectsSection })));
const ContactSection = lazy(() => import('./features/contact').then(module => ({ default: module.ContactSection })));

function App() {
  const { t } = useTranslation()

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 flex flex-col">
          {/* Navigation */}
          <Navigation />

          {/* Main Content with Lazy Loading */}
          <Suspense fallback={
            <div className="flex-1 flex items-center justify-center min-h-screen">
              <LoadingSpinner size="lg" text="Loading portfolio..." />
            </div>
          }>
            {/* Hero Section */}
            <HeroSection />

            {/* About Section */}
            <AboutSection />

            {/* Skills Section */}
            <SkillsSection />

            {/* Projects Section */}
            <ProjectsSection />

            {/* Contact Section */}
            <ContactSection />
          </Suspense>

          {/* Footer */}
          <footer className="bg-gray-900 dark:bg-gray-800 text-white py-8 transition-colors duration-300 mt-auto">
            <div className="container text-center">
              <p>&copy; 2025 Sebastián Arias. {t('footer.allRightsReserved', 'All rights reserved.')}</p>
            </div>
          </footer>
        </div>
      </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App
