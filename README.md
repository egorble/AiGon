# AiGon - Prediction Platform

A modern, AI-powered prediction market platform built with Next.js, featuring stunning 3D animations and a purple-white theme.

## Features

- 🤖 **AI-Powered Analytics** - Advanced machine learning for market insights
- 🎨 **Modern UI/UX** - Beautiful purple-white theme with 3D effects
- ⚡ **Real-time Updates** - Live market data and predictions
- 🔒 **Secure & Transparent** - Blockchain-based smart contracts
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎭 **Smooth Animations** - Framer Motion powered interactions

## Tech Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
aigon/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── 3d-background.tsx # Animated background
│   ├── header.tsx        # Navigation header
│   ├── hero-section.tsx  # Hero section
│   ├── markets-section.tsx # Markets grid
│   ├── features-section.tsx # Features showcase
│   ├── prediction-card.tsx # Market cards
│   └── footer.tsx        # Site footer
├── lib/                  # Utilities
│   └── utils.ts          # Helper functions
└── public/               # Static assets
```

## Customization

### Colors
The project uses a purple-white theme defined in `tailwind.config.ts`:
- Primary: Various shades of purple (`ai-purple-*`)
- Gradients: Purple to light purple
- Glass effects: Semi-transparent overlays

### Animations
All animations are powered by Framer Motion:
- Page transitions
- Hover effects
- 3D card transforms
- Floating elements
- Gradient animations

### Components
Each component is fully customizable and follows modern React patterns:
- TypeScript interfaces
- Responsive design
- Accessibility features
- Performance optimized

## Build for Production

```bash
npm run build
npm start
```

## License

MIT License - feel free to use this project for your own prediction market platform!

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.