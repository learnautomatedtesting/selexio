# Selexio Website - Next.js Version

A modern, responsive emulation of the Selexio.nl website built with Next.js, React, and TypeScript, ready for deployment on AWS Amplify.

## Features

- **Next.js 16** with App Router and TypeScript
- **React 19** with Client Components
- Responsive design matching the original Selexio website
- Hero section with search functionality
- Interactive carousels using Swiper.js
- Job alert modal form
- Cookie consent functionality
- Mobile-responsive navigation
- Static export for optimal performance on Amplify

## Project Structure

```
selexio/
├── app/
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx          # Main home page
│   └── globals.css       # Global styles
├── components/
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Hero section with search
│   ├── Specializations.tsx  # Carousel of service categories
│   ├── Testimonials.tsx  # Testimonial logos carousel
│   ├── ValueProposition.tsx # Help section
│   ├── JobAlertCTA.tsx   # Job alert call-to-action
│   ├── JobAlertModal.tsx # Job alert form modal
│   ├── Footer.tsx        # Footer with contact info
│   └── CookieConsent.tsx # Cookie consent banner
├── public/               # Static assets
├── next.config.js        # Next.js configuration (static export)
├── tsconfig.json         # TypeScript configuration
├── amplify.yml           # AWS Amplify build configuration
└── package.json          # Dependencies and scripts
```

## Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe development
- **Swiper.js** - Touch-enabled carousels
- **CSS3** - Modern styling with CSS Variables

## Local Development

### Prerequisites

- Node.js 18+ and npm

### Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd selexio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production (static export to /out)
- `npm run start` - Start production server (use after build)
- `npm run lint` - Run Next.js linter

## AWS Amplify Deployment

### Prerequisites

- AWS Account
- Git repository (GitHub, GitLab, or Bitbucket)

### Deployment Steps

#### Option 1: Deploy from Git Repository

1. **Push to Git Repository**
   ```bash
   git add .
   git commit -m "Initial commit: Selexio Next.js website"
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

2. **Connect to AWS Amplify**
   - Log in to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" → "Host web app"
   - Select your Git provider and authorize
   - Select the repository and branch

3. **Configure Build Settings**
   - AWS Amplify will automatically detect the `amplify.yml` file
   - The configuration is already set up for Next.js static export
   - Review and click "Save and deploy"

4. **Deploy**
   - AWS Amplify will automatically build and deploy
   - You'll receive a URL like `https://main.xxxxxx.amplifyapp.com`
   - Future commits will trigger automatic deployments

#### Option 2: Manual Deployment

1. **Build the project locally**
   ```bash
   npm run build
   ```

2. **Deploy to Amplify**
   - Navigate to AWS Amplify Console
   - Click "Deploy without Git provider"
   - Upload the `/out` directory as a ZIP file

### Amplify Configuration

The `amplify.yml` file is pre-configured for Next.js:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: out
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

## Color Scheme

- **Primary Green:** `#369590`
- **Secondary Orange:** `#FB8500`
- **Text Dark:** `#212121`
- **Background White:** `#FFFFFF`
- **Background Light:** `#f0f0f0`

## Key Sections

1. **Header** - Fixed navigation with logo, menu, and favorites
2. **Hero Section** - Main banner with search bar and CTAs
3. **Specialization Cards** - Four service categories with carousel
4. **Testimonials** - Company logos in carousel format
5. **Value Proposition** - Help section with CTA buttons
6. **Job Alert CTA** - Call-to-action to set up job alerts
7. **Job Alert Modal** - Form for configuring job alerts
8. **Footer** - Contact information, navigation, and social links
9. **Cookie Consent** - GDPR-compliant cookie banner

## Interactive Features

- ✅ Swiper carousels for specializations and testimonials
- ✅ Job alert modal with form validation
- ✅ Cookie consent banner with localStorage
- ✅ Mobile hamburger menu
- ✅ Smooth scrolling for anchor links
- ✅ Search functionality
- ✅ Favorite button toggle

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Changing Colors

Edit CSS variables in `app/globals.css`:

```css
:root {
    --primary-green: #369590;
    --secondary-orange: #FB8500;
    /* ... */
}
```

### Modifying Content

- **Text content:** Edit component files in `/components`
- **Page structure:** Modify `app/page.tsx`
- **Metadata:** Update `app/layout.tsx`

### Adding New Components

1. Create component in `/components` directory
2. Import and use in `app/page.tsx`

## Performance Optimizations

- Static export for fast loading
- Automatic code splitting by Next.js
- Optimized images support (add Next.js Image component)
- CSS optimization and minification
- Caching strategies configured

## Troubleshooting

### Build Errors

If you encounter build errors:

```bash
# Clear cache and reinstall
rm -rf node_modules .next out
npm install
npm run build
```

### TypeScript Errors

Next.js will auto-configure TypeScript on first run. If issues persist:

```bash
npx next lint
```

## Contributing

This is an emulation project for demonstration purposes. For modifications:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Submit a pull request

## License

This project is for educational/demonstration purposes.

## Notes

- Forms currently log to console (backend integration required for production)
- Images use SVG placeholders (replace with actual images in production)
- Cookie consent uses localStorage (consider server-side for production)
- Static export means no server-side features (API routes, ISR, etc.)

## Next Steps

For production deployment:

- [ ] Add real images to `/public` directory
- [ ] Implement backend API for form submissions
- [ ] Add analytics (Google Analytics, etc.)
- [ ] Configure custom domain in AWS Amplify
- [ ] Set up SSL certificate (automatic with Amplify)
- [ ] Add SEO metadata and Open Graph tags
- [ ] Implement proper error handling
- [ ] Add loading states and skeletons
- [ ] Set up monitoring and logging

## Support

For issues or questions, please open an issue in the repository.
