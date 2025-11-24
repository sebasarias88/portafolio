import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { ThemeProvider, useTheme } from '../ThemeContext'
import { mockLocalStorage } from '../../../test/utils'

// Test component that uses the theme context
const TestComponent = () => {
  const { isDarkMode, toggleTheme } = useTheme()
  return (
    <div>
      <span data-testid="theme-status">
        {isDarkMode ? 'dark' : 'light'}
      </span>
      <button onClick={toggleTheme} data-testid="theme-toggle">
        Toggle Theme
      </button>
    </div>
  )
}

describe('ThemeContext', () => {
  let mockStorage

  beforeEach(() => {
    mockStorage = mockLocalStorage()
    // Reset document classes
    document.documentElement.classList.remove('dark')
  })

  afterEach(() => {
    vi.restoreAllMocks()
    document.documentElement.classList.remove('dark')
  })

  it('provides default light theme', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    expect(screen.getByTestId('theme-status')).toHaveTextContent('light')
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('toggles theme when toggleTheme is called', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    // Initially light
    expect(screen.getByTestId('theme-status')).toHaveTextContent('light')
    expect(document.documentElement).not.toHaveClass('dark')
    
    // Toggle to dark
    fireEvent.click(screen.getByTestId('theme-toggle'))
    
    expect(screen.getByTestId('theme-status')).toHaveTextContent('dark')
    expect(document.documentElement).toHaveClass('dark')
    
    // Toggle back to light
    fireEvent.click(screen.getByTestId('theme-toggle'))
    
    expect(screen.getByTestId('theme-status')).toHaveTextContent('light')
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('loads theme from localStorage on mount', () => {
    mockStorage.getItem.mockReturnValue('true') // Dark mode saved
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    expect(screen.getByTestId('theme-status')).toHaveTextContent('dark')
    expect(document.documentElement).toHaveClass('dark')
    expect(mockStorage.getItem).toHaveBeenCalledWith('darkMode')
  })

  it('saves theme preference to localStorage', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    // Toggle to dark
    fireEvent.click(screen.getByTestId('theme-toggle'))
    
    expect(mockStorage.setItem).toHaveBeenCalledWith('darkMode', 'true')
  })

  it('uses system preference when no localStorage value', () => {
    // Mock system preference for dark mode
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation(query => ({
        matches: query === '(prefers-color-scheme: dark)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    expect(screen.getByTestId('theme-status')).toHaveTextContent('dark')
    expect(document.documentElement).toHaveClass('dark')
  })

  it('handles invalid localStorage values gracefully', () => {
    mockStorage.getItem.mockReturnValue('invalid')
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    // Should default to light mode
    expect(screen.getByTestId('theme-status')).toHaveTextContent('light')
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('throws error when useTheme is used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    
    expect(() => {
      render(<TestComponent />)
    }).toThrow('useTheme must be used within a ThemeProvider')
    
    consoleSpy.mockRestore()
  })

  it('persists theme across re-renders', () => {
    const { rerender } = render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    // Toggle to dark
    fireEvent.click(screen.getByTestId('theme-toggle'))
    expect(screen.getByTestId('theme-status')).toHaveTextContent('dark')
    
    // Re-render
    rerender(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    // Should still be dark
    expect(screen.getByTestId('theme-status')).toHaveTextContent('dark')
    expect(document.documentElement).toHaveClass('dark')
  })

  it('handles multiple theme toggles rapidly', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    const toggleButton = screen.getByTestId('theme-toggle')
    
    // Rapid toggles
    fireEvent.click(toggleButton) // light -> dark
    fireEvent.click(toggleButton) // dark -> light
    fireEvent.click(toggleButton) // light -> dark
    
    expect(screen.getByTestId('theme-status')).toHaveTextContent('dark')
    expect(document.documentElement).toHaveClass('dark')
  })

  it('updates document class when theme changes', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )
    
    // Initially no dark class
    expect(document.documentElement).not.toHaveClass('dark')
    
    // Toggle to dark
    fireEvent.click(screen.getByTestId('theme-toggle'))
    expect(document.documentElement).toHaveClass('dark')
    
    // Toggle to light
    fireEvent.click(screen.getByTestId('theme-toggle'))
    expect(document.documentElement).not.toHaveClass('dark')
  })
})
