import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock Framer Motion
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    button: ({ children, ...props }) => <button {...props}>{children}</button>,
    span: ({ children, ...props }) => <span {...props}>{children}</span>,
    p: ({ children, ...props }) => <p {...props}>{children}</p>,
    h1: ({ children, ...props }) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
    h3: ({ children, ...props }) => <h3 {...props}>{children}</h3>,
    nav: ({ children, ...props }) => <nav {...props}>{children}</nav>,
    footer: ({ children, ...props }) => <footer {...props}>{children}</footer>,
    section: ({ children, ...props }) => <section {...props}>{children}</section>,
    article: ({ children, ...props }) => <article {...props}>{children}</article>,
    aside: ({ children, ...props }) => <aside {...props}>{children}</aside>,
    header: ({ children, ...props }) => <header {...props}>{children}</header>,
    main: ({ children, ...props }) => <main {...props}>{children}</main>,
    ul: ({ children, ...props }) => <ul {...props}>{children}</ul>,
    li: ({ children, ...props }) => <li {...props}>{children}</li>,
    a: ({ children, ...props }) => <a {...props}>{children}</a>,
    img: ({ ...props }) => <img {...props} />,
    svg: ({ children, ...props }) => <svg {...props}>{children}</svg>,
    path: ({ ...props }) => <path {...props} />,
    circle: ({ ...props }) => <circle {...props} />,
    rect: ({ ...props }) => <rect {...props} />,
    polygon: ({ ...props }) => <polygon {...props} />,
    line: ({ ...props }) => <line {...props} />,
    polyline: ({ ...props }) => <polyline {...props} />,
    ellipse: ({ ...props }) => <ellipse {...props} />,
    g: ({ children, ...props }) => <g {...props}>{children}</g>,
    defs: ({ children, ...props }) => <defs {...props}>{children}</defs>,
    clipPath: ({ children, ...props }) => <clipPath {...props}>{children}</clipPath>,
    use: ({ ...props }) => <use {...props} />,
    text: ({ children, ...props }) => <text {...props}>{children}</text>,
    tspan: ({ children, ...props }) => <tspan {...props}>{children}</tspan>,
    foreignObject: ({ children, ...props }) => <foreignObject {...props}>{children}</foreignObject>,
    pattern: ({ children, ...props }) => <pattern {...props}>{children}</pattern>,
    mask: ({ children, ...props }) => <mask {...props}>{children}</mask>,
    filter: ({ children, ...props }) => <filter {...props}>{children}</filter>,
    feGaussianBlur: ({ ...props }) => <feGaussianBlur {...props} />,
    feColorMatrix: ({ ...props }) => <feColorMatrix {...props} />,
    feBlend: ({ ...props }) => <feBlend {...props} />,
    feComposite: ({ ...props }) => <feComposite {...props} />,
    feConvolveMatrix: ({ ...props }) => <feConvolveMatrix {...props} />,
    feDiffuseLighting: ({ children, ...props }) => <feDiffuseLighting {...props}>{children}</feDiffuseLighting>,
    feDisplacementMap: ({ ...props }) => <feDisplacementMap {...props} />,
    feFlood: ({ ...props }) => <feFlood {...props} />,
    feImage: ({ ...props }) => <feImage {...props} />,
    feMerge: ({ children, ...props }) => <feMerge {...props}>{children}</feMerge>,
    feMergeNode: ({ ...props }) => <feMergeNode {...props} />,
    feMorphology: ({ ...props }) => <feMorphology {...props} />,
    feOffset: ({ ...props }) => <feOffset {...props} />,
    feSpecularLighting: ({ children, ...props }) => <feSpecularLighting {...props}>{children}</feSpecularLighting>,
    feTile: ({ ...props }) => <feTile {...props} />,
    feTurbulence: ({ ...props }) => <feTurbulence {...props} />,
    feDistantLight: ({ ...props }) => <feDistantLight {...props} />,
    fePointLight: ({ ...props }) => <fePointLight {...props} />,
    feSpotLight: ({ ...props }) => <feSpotLight {...props} />,
    feFuncR: ({ ...props }) => <feFuncR {...props} />,
    feFuncG: ({ ...props }) => <feFuncG {...props} />,
    feFuncB: ({ ...props }) => <feFuncB {...props} />,
    feFuncA: ({ ...props }) => <feFuncA {...props} />,
    feComponentTransfer: ({ children, ...props }) => <feComponentTransfer {...props}>{children}</feComponentTransfer>,
    feDropShadow: ({ ...props }) => <feDropShadow {...props} />,
    animate: ({ children, ...props }) => <div {...props}>{children}</div>,
    AnimatePresence: ({ children, ...props }) => <div {...props}>{children}</div>
  },
  AnimatePresence: ({ children }) => children,
  useAnimationControls: () => ({
    start: vi.fn(),
    stop: vi.fn(),
    set: vi.fn()
  }),
  useMotionValue: (initial) => ({
    get: () => initial,
    set: vi.fn(),
    on: vi.fn()
  }),
  useTransform: () => ({
    get: () => 0,
    set: vi.fn(),
    on: vi.fn()
  }),
  useSpring: () => ({
    get: () => 0,
    set: vi.fn(),
    on: vi.fn()
  }),
  useMotionValueEvent: vi.fn(),
  useScroll: () => ({
    scrollX: { get: () => 0, on: vi.fn() },
    scrollY: { get: () => 0, on: vi.fn() },
    scrollXProgress: { get: () => 0, on: vi.fn() },
    scrollYProgress: { get: () => 0, on: vi.fn() }
  }),
  useTransform: () => ({
    get: () => 0,
    set: vi.fn(),
    on: vi.fn()
  }),
  useInView: () => [vi.fn(), false],
  useReducedMotion: () => false,
  useCycle: (a, b) => [a, vi.fn()],
  useAnimationFrame: vi.fn(),
  useMotionTemplate: (template) => template,
  useTime: () => ({ get: () => 0 }),
  useVelocity: () => ({ get: () => 0 }),
  useAcceleration: () => ({ get: () => 0 }),
  useMotionValue: (initial) => ({
    get: () => initial,
    set: vi.fn(),
    on: vi.fn()
  }),
  useTransform: () => ({
    get: () => 0,
    set: vi.fn(),
    on: vi.fn()
  }),
  useSpring: () => ({
    get: () => 0,
    set: vi.fn(),
    on: vi.fn()
  }),
  useMotionValueEvent: vi.fn(),
  useScroll: () => ({
    scrollX: { get: () => 0, on: vi.fn() },
    scrollY: { get: () => 0, on: vi.fn() },
    scrollXProgress: { get: () => 0, on: vi.fn() },
    scrollYProgress: { get: () => 0, on: vi.fn() }
  }),
  useTransform: () => ({
    get: () => 0,
    set: vi.fn(),
    on: vi.fn()
  }),
  useInView: () => [vi.fn(), false],
  useReducedMotion: () => false,
  useCycle: (a, b) => [a, vi.fn()],
  useAnimationFrame: vi.fn(),
  useMotionTemplate: (template) => template,
  useTime: () => ({ get: () => 0 }),
  useVelocity: () => ({ get: () => 0 }),
  useAcceleration: () => ({ get: () => 0 })
}))

// Mock IntersectionObserver
global.IntersectionObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn()
}))

// Mock ResizeObserver
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn()
}))

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}
global.localStorage = localStorageMock

// Mock scrollTo
global.scrollTo = vi.fn()

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  warn: vi.fn(),
  error: vi.fn(),
}
