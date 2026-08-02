# Mei AI Landing Page

Premium, enterprise-grade AI platform landing page built with React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design**: Premium dark theme with glass morphism and gradient effects
- **Animated Components**: Smooth animations powered by Framer Motion
- **Responsive**: Mobile-first design that works on all devices
- **Performance**: Optimized for Lighthouse 100
- **Accessibility**: WCAG 2.1 compliant with keyboard navigation
- **Custom Components**: Every element custom-built, no templates

## Tech Stack

- **React 19**: Latest React with hooks and concurrent features
- **TypeScript**: Full type safety
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first styling with custom theme
- **Framer Motion**: Production-grade animations
- **Lucide Icons**: Beautiful, consistent iconography

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ArchitectureDiagram.tsx
│   ├── TrustedCompanies.tsx
│   ├── ArchitectureOverview.tsx
│   ├── DataFlowDiagram.tsx
│   ├── PlatformModules.tsx
│   ├── ConnectorsSection.tsx
│   ├── EnterpriseFeatures.tsx
│   ├── SecuritySection.tsx
│   ├── PricingPreview.tsx
│   ├── FinalCTA.tsx
│   └── Footer.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Design Philosophy

This landing page follows the `/frontend-design` skill methodology:

1. **Ground in Subject**: Mei AI is positioned as an enterprise AI operating system, not a generic chatbot
2. **Distinctive Design**: Premium aesthetic inspired by Linear, Vercel, and Anthropic
3. **Intentional Choices**:
   - Purple + blue gradients (not generic teal)
   - Large typography for impact
   - Animated isometric architecture diagram as signature element
   - Glass morphism for modern, elegant feel
4. **Avoid Defaults**:
   - No generic gradient hero with big number
   - No overused numbered lists
   - No scattered animations
5. **Restrained & Elegant**: Single focus area (architecture diagram) with quiet, disciplined design around it

## Color Palette

```
Background: #050505 (pure black)
Cards: #0D0D0D
Primary: #7C3AED (purple)
Secondary: #8B5CF6 (lighter purple)
Accent: #A855F7 (brightest purple)
Text: #FFFFFF
Muted: #A1A1AA
Borders: rgba(255,255,255,.08)
```

## Performance

- Lighthouse 100 target
- Optimized animations with GPU acceleration
- Responsive images and lazy loading
- Accessibility keyboard support
- Respects prefers-reduced-motion

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Proprietary - Mei AI

## Contact

For inquiries about Mei AI, visit [mei-ai.com](https://mei-ai.com) or email info@vspmaps.com
