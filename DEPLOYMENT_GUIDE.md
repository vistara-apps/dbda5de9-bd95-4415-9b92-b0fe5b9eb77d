# GoalJar Deployment Guide

## Overview

GoalJar is a Base MiniApp designed to run within Farcaster clients. This guide covers the deployment process and production considerations.

## Prerequisites

- Node.js 18+
- npm or yarn
- Base account with MiniApp permissions
- OnchainKit API key

## Environment Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd goaljar-miniapp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create `.env.local` with:
   ```env
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key_here
   ```

## Development

1. **Start development server:**
   ```bash
   npm run dev
   ```

2. **Test in Base App:**
   - Open Base App or Farcaster client
   - Navigate to `http://localhost:3000`
   - Test all features:
     - User onboarding
     - Goal creation
     - Fund addition
     - Achievement system

## Production Build

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Test production build:**
   ```bash
   npm start
   ```

## Deployment Options

### Option 1: Vercel (Recommended)

1. **Connect to Vercel:**
   ```bash
   npx vercel
   ```

2. **Configure environment variables in Vercel:**
   - Go to Vercel dashboard
   - Project settings > Environment Variables
   - Add `NEXT_PUBLIC_ONCHAINKIT_API_KEY`

3. **Deploy:**
   ```bash
   npx vercel --prod
   ```

### Option 2: Base MiniApp Hosting

1. **Build for production:**
   ```bash
   npm run build
   ```

2. **Deploy to Base infrastructure:**
   - Follow Base MiniApp deployment documentation
   - Ensure proper frame configuration
   - Set up proper CORS policies

## Base MiniApp Configuration

### Frame Configuration

Ensure your `next.config.mjs` includes proper frame headers:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'ALLOWALL'
          },
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors *;"
          }
        ]
      }
    ]
  }
}

export default nextConfig;
```

### MiniApp Manifest

Create a `miniapp.json` in your public directory:

```json
{
  "name": "GoalJar",
  "description": "Visualize, gamify, and conquer your savings goals",
  "icon": "/icon.png",
  "url": "https://your-domain.com",
  "permissions": ["wallet", "notifications"]
}
```

## Production Checklist

### Pre-deployment
- [ ] All environment variables configured
- [ ] Production build tested locally
- [ ] Error boundaries implemented
- [ ] Loading states handled
- [ ] Responsive design verified
- [ ] Accessibility considerations addressed

### Security
- [ ] API keys properly secured
- [ ] Input validation implemented
- [ ] Rate limiting configured
- [ ] HTTPS enabled
- [ ] CORS properly configured

### Performance
- [ ] Images optimized
- [ ] Bundle size analyzed
- [ ] Lazy loading implemented where appropriate
- [ ] Caching strategies configured

### Monitoring
- [ ] Error tracking set up (e.g., Sentry)
- [ ] Analytics configured
- [ ] Performance monitoring enabled

## Post-deployment

1. **Test in production:**
   - Verify all features work in Base App
   - Test wallet connections
   - Check transaction flows
   - Validate achievement system

2. **Monitor and iterate:**
   - Set up error monitoring
   - Track user engagement
   - Gather feedback for improvements

## Troubleshooting

### Common Issues

1. **MiniApp not loading:**
   - Check frame headers
   - Verify Base App compatibility
   - Check console for errors

2. **Wallet connection issues:**
   - Verify OnchainKit configuration
   - Check API key validity
   - Ensure proper permissions

3. **Transaction failures:**
   - Verify Base network configuration
   - Check wallet balance
   - Review transaction error messages

### Support

For deployment issues:
- Check Base documentation
- Review MiniKit documentation
- Check Vercel deployment logs
- Verify environment variable configuration

## Future Enhancements

- Automated deployment pipeline
- Multi-environment support (staging/production)
- A/B testing framework
- Advanced analytics integration

