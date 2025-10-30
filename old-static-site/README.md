# Selexio Website Emulation

This is an emulation of the Selexio.nl website, ready for deployment on AWS Amplify.

## Features

- Responsive design matching the original Selexio website
- Hero section with search functionality
- Specialization cards carousel
- Testimonials section with carousel
- Job alert modal form
- Cookie consent functionality
- Mobile-responsive navigation
- Contact information and footer

## Project Structure

```
selexio/
├── index.html              # Main HTML file
├── assets/
│   ├── css/
│   │   └── styles.css     # All styling
│   ├── js/
│   │   └── script.js      # Interactive functionality
│   └── images/            # Directory for images
├── amplify.yml            # AWS Amplify build configuration
└── README.md              # This file
```

## Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript
- Swiper.js (for carousels)

## Local Development

1. Clone this repository
2. Open `index.html` in a web browser
3. Or use a local server:
   ```bash
   python -m http.server 8000
   # or
   npx serve
   ```

## AWS Amplify Deployment

### Prerequisites

- AWS Account
- Git repository (this project is already initialized)

### Deployment Steps

1. **Push to Git Repository** (GitHub, GitLab, or Bitbucket)
   ```bash
   git add .
   git commit -m "Initial commit: Selexio website emulation"
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

2. **Connect to AWS Amplify**
   - Log in to AWS Console
   - Navigate to AWS Amplify
   - Click "New app" → "Host web app"
   - Select your Git provider
   - Authorize AWS Amplify to access your repository
   - Select the repository and branch

3. **Configure Build Settings**
   - AWS Amplify will automatically detect the `amplify.yml` file
   - Review the build settings (should be already configured)
   - Click "Save and deploy"

4. **Deploy**
   - AWS Amplify will automatically build and deploy your app
   - You'll receive a unique URL (e.g., `https://main.xxxxxx.amplifyapp.com`)
   - Any future commits will trigger automatic deployments

### Manual Deployment via AWS Amplify Console

Alternatively, you can deploy without Git:

1. Navigate to AWS Amplify Console
2. Click "Deploy without Git provider"
3. Drag and drop your project folder or upload as ZIP
4. AWS Amplify will deploy your static site

## Color Scheme

- Primary Green: `#369590`
- Secondary Orange: `#FB8500`
- Text Dark: `#212121`
- Background White: `#FFFFFF`
- Background Light: `#f0f0f0`

## Key Sections

1. **Header**: Fixed navigation with logo and menu items
2. **Hero Section**: Main banner with search and CTA buttons
3. **Specialization Cards**: Four service categories with carousels
4. **Testimonials**: Company logos in carousel format
5. **Value Proposition**: Help section with CTA buttons
6. **Job Alert**: Modal form for setting up job alerts
7. **Footer**: Contact information, navigation, and social links

## Interactive Features

- Swiper carousels for specializations and testimonials
- Job alert modal with form validation
- Cookie consent banner
- Mobile hamburger menu
- Smooth scrolling for anchor links
- Search functionality (form submission)
- Favorite button toggle

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

To customize the website:

1. **Colors**: Edit CSS variables in `assets/css/styles.css`
2. **Content**: Modify text in `index.html`
3. **Functionality**: Update `assets/js/script.js`

## Notes

- This is an emulation based on the original Selexio.nl website analysis
- Images are represented with placeholders (SVG and text)
- Forms currently log to console (no backend integration)
- Cookie consent uses localStorage

## License

This project is for educational/demonstration purposes.
