import { describe, it, expect, vi, beforeEach } from 'vitest'
import { 
  scrollToElement, 
  formatDate, 
  truncateText, 
  generateId, 
  isInViewport, 
  debounce 
} from '../index'

describe('Utility Functions', () => {
  beforeEach(() => {
    // Mock scrollTo
    global.scrollTo = vi.fn()
    
    // Mock getElementById
    global.document.getElementById = vi.fn()
    
    // Mock getBoundingClientRect
    const mockRect = {
      top: 0,
      left: 0,
      bottom: 100,
      right: 100,
      width: 100,
      height: 100
    }
    
    global.Element.prototype.getBoundingClientRect = vi.fn(() => mockRect)
  })

  describe('scrollToElement', () => {
    it('handles non-existent element gracefully', () => {
      global.document.getElementById.mockReturnValue(null)
      
      expect(() => scrollToElement('non-existent')).not.toThrow()
    })
  })

  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = new Date('2024-01-15')
      const formatted = formatDate(date)
      
      expect(formatted).toMatch(/January 15, 2024/)
    })

    it('handles invalid date', () => {
      const formatted = formatDate('invalid-date')
      expect(formatted).toBe('Invalid Date')
    })

    it('formats current date', () => {
      const now = new Date()
      const formatted = formatDate(now)
      
      expect(formatted).toMatch(/\w+ \d+, \d{4}/)
    })
  })

  describe('truncateText', () => {
    it('truncates text longer than max length', () => {
      const text = 'This is a very long text that should be truncated'
      const truncated = truncateText(text, 20)
      
      expect(truncated).toContain('...')
      expect(truncated.length).toBeLessThanOrEqual(23) // 20 + 3 for '...'
    })

    it('returns original text if shorter than max length', () => {
      const text = 'Short text'
      const truncated = truncateText(text, 20)
      
      expect(truncated).toBe(text)
    })

    it('handles empty string', () => {
      const truncated = truncateText('', 10)
      expect(truncated).toBe('')
    })
  })

  describe('generateId', () => {
    it('generates unique IDs', () => {
      const id1 = generateId()
      const id2 = generateId()
      
      expect(id1).not.toBe(id2)
      expect(typeof id1).toBe('string')
      expect(typeof id2).toBe('string')
    })

    it('generates IDs with custom prefix', () => {
      const id = generateId('test')
      
      expect(id).toMatch(/^test/)
    })

    it('generates IDs with timestamp', () => {
      const id = generateId('', true)
      
      expect(id).toMatch(/^\d{13}/)
    })
  })

  describe('isInViewport', () => {
    it('returns true when element is in viewport', () => {
      const mockElement = {
        getBoundingClientRect: () => ({
          top: 100,
          left: 100,
          bottom: 200,
          right: 200,
          width: 100,
          height: 100
        })
      }
      
      // Mock viewport dimensions
      Object.defineProperty(window, 'innerHeight', { value: 800 })
      Object.defineProperty(window, 'innerWidth', { value: 1200 })
      
      const result = isInViewport(mockElement)
      expect(result).toBe(true)
    })

    it('returns false when element is outside viewport', () => {
      const mockElement = {
        getBoundingClientRect: () => ({
          top: 1000,
          left: 100,
          bottom: 1100,
          right: 200,
          width: 100,
          height: 100
        })
      }
      
      Object.defineProperty(window, 'innerHeight', { value: 800 })
      Object.defineProperty(window, 'innerWidth', { value: 1200 })
      
      const result = isInViewport(mockElement)
      expect(result).toBe(false)
    })
  })

  describe('debounce', () => {
    it('debounces function calls', async () => {
      const mockFn = vi.fn()
      const debouncedFn = debounce(mockFn, 100)
      
      // Call multiple times rapidly
      debouncedFn()
      debouncedFn()
      debouncedFn()
      
      expect(mockFn).not.toHaveBeenCalled()
      
      // Wait for debounce delay
      await new Promise(resolve => setTimeout(resolve, 150))
      
      expect(mockFn).toHaveBeenCalledTimes(1)
    })

    it('passes arguments to debounced function', async () => {
      const mockFn = vi.fn()
      const debouncedFn = debounce(mockFn, 100)
      
      debouncedFn('arg1', 'arg2')
      
      await new Promise(resolve => setTimeout(resolve, 150))
      
      expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2')
    })
  })
})
