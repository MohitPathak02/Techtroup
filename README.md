# TechTroupe Clone

A modern, responsive frontend website clone of the TechTroupe website built with React and Vite.

## Features

- **Responsive Design**: Mobile-first approach with modern CSS Grid and Flexbox
- **Modern UI/UX**: Clean, professional design matching the original TechTroupe website
- **React Router**: Client-side routing for smooth navigation
- **Component-Based Architecture**: Modular, reusable components
- **CSS Variables**: Consistent theming with CSS custom properties
- **Hover Effects**: Smooth animations and transitions
- **Professional Layout**: Hero section, services, portfolio, and contact forms

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Styling**: CSS3 with custom properties
- **Animations**: CSS transitions and transforms
- **Icons**: SVG and CSS-based icons

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header
│   └── ProjectCard.jsx     # Portfolio project cards
├── pages/
│   ├── Home.jsx            # Landing page with hero and services
│   ├── Work.jsx            # Portfolio showcase
│   ├── About.jsx           # Company story and values
│   └── Contact.jsx         # Contact form
├── App.jsx                 # Main app component with routing
├── main.jsx                # App entry point
└── index.css               # Global styles and components
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Design Features

### Color Scheme
- **Primary**: #2655A3 (TechTroupe brand blue)
- **Secondary**: #6B7280 (Professional gray)
- **Accent**: #0f172a (Dark accent)
- **Background**: #f8fafc (Light background)

### Typography
- **Font Family**: Inter (system font fallbacks)
- **Headings**: Bold weights with proper hierarchy
- **Body Text**: Optimized line-height for readability

### Layout
- **Container**: Max-width 1200px with responsive padding
- **Grid System**: CSS Grid for modern layouts
- **Spacing**: Consistent spacing using CSS custom properties
- **Responsive**: Mobile-first responsive design

## Components

### Header
- Sticky navigation with backdrop blur
- Logo with brand colors
- Active state indicators
- Mobile-responsive menu

### Hero Section
- Large, impactful headline
- Gradient background with subtle texture
- Call-to-action button
- Responsive typography

### Project Cards
- Hover animations
- Image placeholders (using Unsplash)
- Tag system for categorization
- Smooth transitions

### Services Section
- Grid layout for service categories
- Hover effects on cards
- Comprehensive service listings
- Professional presentation

### Footer
- Multi-column layout
- Social media links
- Navigation shortcuts
- Brand reinforcement

## Customization

### Colors
Update the CSS custom properties in `src/index.css`:
```css
:root {
  --primary: #2655A3;    /* Brand primary color */
  --secondary: #6B7280;  /* Secondary color */
  --accent: #0f172a;     /* Accent color */
}
```

### Content
- Update project data in `src/pages/Home.jsx` and `src/pages/Work.jsx`
- Modify services in the services section
- Update company information in About and Contact pages

### Images
Replace Unsplash image URLs with your own project images:
```jsx
image: 'https://your-domain.com/image.jpg'
```

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **CSS Features**: CSS Grid, CSS Custom Properties, Backdrop Filter
- **JavaScript**: ES6+ features supported by modern browsers

## Performance

- **Lazy Loading**: Images load on demand
- **CSS Optimization**: Efficient selectors and minimal repaints
- **Smooth Scrolling**: CSS-based smooth scroll behavior
- **Optimized Animations**: GPU-accelerated transforms

## Future Enhancements

- **Dark Mode**: Toggle between light and dark themes
- **Image Gallery**: Lightbox for project images
- **Blog Section**: Company updates and insights
- **Testimonials**: Client feedback showcase
- **Portfolio Filtering**: Category-based project filtering
- **Contact Form**: Backend integration for form submission

## License

This project is created for educational purposes as a frontend assignment clone of the TechTroupe website.

## Credits

- **Original Design**: TechTroupe (https://techtroupe.framer.website/)
- **Images**: Unsplash (placeholder images)
- **Icons**: CSS-based and SVG icons
- **Fonts**: Inter font family
"# fun_frontend" 
