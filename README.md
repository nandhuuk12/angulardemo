# Nans Catering - Angular Single Page Application

## Overview

A modern, responsive single-page Angular application for **Nans Catering**, featuring authentic South Indian catering services. The website showcases their menu offerings, event types, gallery, and provides an integrated quote request system.

## 🌟 Features

### Business Features
- **Comprehensive Menu System**: Breakfast, Lunch, Tea & Snacks, Dinner, and Special Event Menus
- **Event Types**: 11+ event categories including weddings, corporate events, birthdays, festivals, and religious ceremonies
- **Photo Gallery**: Interactive gallery with lightbox modal for showcasing dishes and events
- **Quote Request System**: Full-featured form with validation and API integration
- **Customer Testimonials**: Rotating carousel showcasing client feedback
- **Contact Integration**: Click-to-call and mailto links throughout the site

### Technical Features
- **Single Page Application**: No routing, smooth scrolling between sections
- **Data-Driven**: JSON-based menu and content management
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- **Accessibility**: WCAG AA compliant with proper ARIA labels and keyboard navigation
- **Modern Styling**: SCSS with CSS custom properties and component-based architecture
- **Form Validation**: Client-side validation with real-time feedback
- **TypeScript**: Strongly typed with comprehensive interfaces

## 🎨 Design

### Color Palette
- **Primary Maroon**: `#8B1538` - Brand color for headers, buttons, and accent elements
- **Accent Saffron**: `#FF9800` - Call-to-action buttons and highlights
- **Neutral Tones**: Cream and white backgrounds with dark gray text for readability
- **Success Green**: `#4CAF50` - Vegetarian indicators
- **Error Red**: `#F44336` - Non-vegetarian indicators and validation errors

### Typography
- **Font Family**: Poppins (Google Fonts) for modern, readable text
- **Responsive Sizing**: Fluid typography that scales appropriately across devices
- **Visual Hierarchy**: Clear heading structure with appropriate contrast

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm 7+
- Angular CLI 15+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd nans-catering

# Install dependencies
npm install

# Start the development server
npm start

# Open browser to http://localhost:4200
```

### Build for Production

```bash
# Build the application
npm run build

# Build files will be in dist/nans-catering/
```

## 📊 Data Management

### Menu Content Updates

The website content is driven by the `src/assets/data/menus.json` file. To update menus, events, or gallery items:

1. **Edit Menu Items**: Update the `menus` section with new dishes, descriptions, and pricing
2. **Modify Events**: Add or modify event types in the `events` array
3. **Update Gallery**: Add new gallery items with proper categorization
4. **Business Info**: Update contact information in the `business` section

### JSON Structure Example

```json
{
  "business": {
    "name": "Nans Catering",
    "email": "nandha1224@gmail.com",
    "phone": "+918220527213"
  },
  "menus": {
    "breakfast": [
      {
        "name": "Idli",
        "desc": "Soft steamed rice cakes served with sambar & coconut chutney",
        "veg": true,
        "priceRange": "₹60-80"
      }
    ]
  }
}
```

## 🏗️ Architecture

### Component Structure

```
src/app/
├── components/
│   ├── header/           # Navigation and contact info
│   ├── hero/             # Hero section with CTA
│   ├── about/            # About section
│   ├── events/           # Event types cards
│   ├── menu-list/        # Data-driven menu sections
│   ├── gallery/          # Photo gallery with lightbox
│   ├── quote-form/       # Quote request form
│   ├── testimonials/     # Customer testimonials carousel
│   └── footer/           # Footer with links and info
├── services/
│   └── data.service.ts   # API service for data management
├── models/
│   ├── business.model.ts
│   ├── event.model.ts
│   ├── menu.model.ts
│   ├── gallery.model.ts
│   ├── testimonial.model.ts
│   └── quote.model.ts
└── assets/
    └── data/
        └── menus.json    # Main data file
```

### Services

- **DataService**: Handles all data operations including menu loading, quote submission, and testimonials
- **HTTP Integration**: Ready for backend API integration
- **Error Handling**: Graceful fallbacks for data loading failures

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1023px (two column grid)
- **Desktop**: 1024px+ (multi-column layouts)

### Mobile Features
- Collapsible navigation
- Touch-friendly buttons and form elements
- Optimized typography scaling
- Simplified layouts while maintaining functionality

## ♿ Accessibility

### Features Implemented
- **Semantic HTML**: Proper use of header, nav, main, section, article elements
- **ARIA Labels**: Comprehensive labeling for screen readers
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Focus Management**: Visible focus indicators and logical tab order
- **Color Contrast**: WCAG AA compliant color combinations
- **Screen Reader Support**: Alternative text and descriptions

### Testing
The application has been tested with:
- Screen reader compatibility
- Keyboard-only navigation
- Color contrast analyzers
- Mobile accessibility features

## 🔧 Customization

### Styling
The application uses SCSS with CSS custom properties for easy theming:

```scss
:root {
  --primary-maroon: #8B1538;
  --accent-saffron: #FF9800;
  // Modify these variables to change the theme
}
```

### Adding New Sections
1. Create a new component: `ng generate component components/new-section`
2. Add the component to `app.component.html`
3. Update the navigation links in header and footer
4. Add corresponding data models if needed

## 🧪 Testing

### Manual Testing Completed
- ✅ Responsive design across all breakpoints
- ✅ Form validation and submission
- ✅ Smooth scrolling navigation
- ✅ Data loading and error handling
- ✅ Accessibility features
- ✅ Cross-browser compatibility

### Running Tests

```bash
# Run unit tests
npm test

# Run e2e tests
npm run e2e

# Run linting
npm run lint
```

## 🚀 Deployment

### Static Hosting
The application builds to static files suitable for hosting on:
- Netlify
- Vercel  
- GitHub Pages
- AWS S3 + CloudFront
- Any static web server

### Environment Configuration
For different environments, update the data service endpoints and any environment-specific configurations.

## 🔮 Future Enhancements

### Planned Features
- **Backend Integration**: Connect to a proper API for quote submission
- **Content Management**: Admin panel for menu updates
- **Online Ordering**: Shopping cart and payment integration
- **Real Images**: Replace placeholders with actual food photography
- **Multi-language**: Tamil and Hindi language support
- **SEO Optimization**: Meta tags and structured data
- **Performance**: Image lazy loading and code splitting

### Technical Improvements
- Unit test coverage expansion
- E2E testing with Cypress
- Performance monitoring
- Analytics integration
- Progressive Web App features

## 📞 Support

For technical support or questions about the codebase:
- Review the component documentation
- Check the data service implementation
- Refer to Angular 15 documentation
- Examine the SCSS styling patterns

For business inquiries:
- **Email**: nandha1224@gmail.com
- **Phone**: +91 82205 27213

---

**Built with ❤️ using Angular 15, TypeScript, and SCSS**

*This application demonstrates modern web development practices with a focus on user experience, accessibility, and maintainable code architecture.*