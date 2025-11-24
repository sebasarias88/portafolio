import React from 'react'
import { render } from '@testing-library/react'
import { ThemeProvider } from '../shared/context/ThemeContext'

// Custom render function that includes providers
export const renderWithProviders = (ui, options = {}) => {
  const AllTheProviders = ({ children }) => {
    return (
      <ThemeProvider>
        {children}
      </ThemeProvider>
    )
  }

  return render(ui, { wrapper: AllTheProviders, ...options })
}

// Mock data for testing
export const mockPortfolioData = {
  name: 'Sebastián Arias',
  title: 'Full Stack Developer',
  email: 'sebasarias78@gmail.com',
  phone: '+57 301 661 1852',
  location: 'Colombia',
  description: 'Passionate about creating modern, efficient, and user-friendly web applications.',
  keywords: ['React', 'JavaScript', 'Node.js', 'Full Stack', 'Web Development']
}

export const mockNavigationItems = [
  { id: 'home', label: 'Home', icon: 'FiHome' },
  { id: 'about', label: 'About', icon: 'FiUser' },
  { id: 'skills', label: 'Skills', icon: 'FiCode' },
  { id: 'projects', label: 'Projects', icon: 'FiFolder' },
  { id: 'contact', label: 'Contact', icon: 'FiMail' }
]

export const mockSkills = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 90, icon: 'FiCode' },
      { name: 'JavaScript', level: 85, icon: 'FiCode' },
      { name: 'HTML', level: 95, icon: 'FiFileText' },
      { name: 'CSS', level: 90, icon: 'FiLayers' }
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 88, icon: 'FiServer' },
      { name: 'Nest.js', level: 82, icon: 'FiServer' },
      { name: 'MySQL', level: 85, icon: 'FiDatabase' },
      { name: 'MongoDB', level: 80, icon: 'FiDatabase' }
    ]
  }
]

export const mockProjects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'A modern e-commerce platform built with React and Node.js',
    image: '/project1.jpg',
    technologies: ['React', 'Node.js', 'MongoDB'],
    category: 'web',
    githubUrl: 'https://github.com/example/project1',
    liveUrl: 'https://project1.com',
    featured: true
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task management application',
    image: '/project2.jpg',
    technologies: ['React', 'TypeScript', 'Firebase'],
    category: 'web',
    githubUrl: 'https://github.com/example/project2',
    liveUrl: 'https://project2.com',
    featured: false
  }
]

// Helper functions for testing
export const waitForElementToBeRemoved = (element) => {
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (!document.contains(element)) {
        observer.disconnect()
        resolve()
      }
    })
    observer.observe(document.body, { childList: true, subtree: true })
  })
}

export const mockScrollTo = () => {
  const mockScrollTo = vi.fn()
  Object.defineProperty(window, 'scrollTo', {
    value: mockScrollTo,
    writable: true
  })
  return mockScrollTo
}

export const mockIntersectionObserver = () => {
  const mockIntersectionObserver = vi.fn()
  mockIntersectionObserver.mockReturnValue({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn()
  })
  window.IntersectionObserver = mockIntersectionObserver
  return mockIntersectionObserver
}

export const mockLocalStorage = () => {
  const store = {}
  const mockLocalStorage = {
    getItem: vi.fn((key) => store[key]),
    setItem: vi.fn((key, value) => {
      store[key] = value
    }),
    removeItem: vi.fn((key) => {
      delete store[key]
    }),
    clear: vi.fn(() => {
      Object.keys(store).forEach(key => delete store[key])
    })
  }
  Object.defineProperty(window, 'localStorage', {
    value: mockLocalStorage,
    writable: true
  })
  return mockLocalStorage
}

// Test constants
export const TEST_IDS = {
  NAVIGATION: 'navigation',
  HERO_SECTION: 'hero-section',
  ABOUT_SECTION: 'about-section',
  SKILLS_SECTION: 'skills-section',
  PROJECTS_SECTION: 'projects-section',
  CONTACT_SECTION: 'contact-section',
  THEME_TOGGLE: 'theme-toggle',
  MOBILE_MENU: 'mobile-menu',
  LOADING_SPINNER: 'loading-spinner',
  ERROR_BOUNDARY: 'error-boundary'
}

export const TEST_LABELS = {
  NAVIGATION_HOME: 'Navigate to Home section',
  NAVIGATION_ABOUT: 'Navigate to About section',
  NAVIGATION_SKILLS: 'Navigate to Skills section',
  NAVIGATION_PROJECTS: 'Navigate to Projects section',
  NAVIGATION_CONTACT: 'Navigate to Contact section',
  THEME_TOGGLE: 'Switch to light mode',
  MOBILE_MENU_TOGGLE: 'Toggle mobile menu',
  CLOSE_MENU: 'Close menu'
}
