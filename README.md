# Militärkantine St.Gallen - Luxury Hospitality Website

A production-grade luxury hospitality website built with Next.js 14, featuring a sophisticated dark design with gold accents, complete internationalization support, and modern web technologies.

## 🌟 Features

### Multi-Language Support (i18n)
- **5 Languages**: German (default), English, French, Italian, Chinese (Simplified)
- Complete translation system with localStorage persistence
- Language switcher in desktop and mobile navigation
- Every UI element fully translated

### Design System
- **Luxury Dark Theme**: Elegant charcoal background with warm gold (#D4AF37) accents
- **Typography**: 
  - Playfair Display (serif) for headings
  - Inter (sans-serif) for body text
- **Fully Responsive**: Mobile-first design, tablet, and desktop optimized
- **Smooth Animations**: Framer Motion for elegant transitions

### Navigation
- **Desktop**: Sticky header with mega menu dropdowns for all sections
- **Mobile**: Responsive hamburger menu with accordion-style submenus
- **Sections**:
  - Food (Breakfast, Weekend Brunch, Lunch, Dinner, Children)
  - Sleeping (Tower Room, Park Room, Standard Room, Longstay Room)
  - Culture (Events, Art)
  - Celebrate (Saal, Alte Küche)
  - Meeting (Rent a Room, Half Day Package, Full Day Package, Conference with Overnight Stay)
  - Our House (Vouchers, Team, Jobs, Contact & Arrival)
  - Philosophy (Commitment, Suppliers, Certificates)

### Home Page Sections
1. **Hero Section**: Fullscreen cinematic background with CTAs
2. **Introduction**: Story of hospitality with engaging imagery
3. **Food Experience**: Showcase of breakfast, brunch, lunch, and dinner
4. **Sleeping Experience**: Boutique hotel room presentation
5. **Culture & Community**: Events and art exhibitions
6. **Celebrate**: Event venues for special occasions
7. **Meeting**: Professional conference and meeting spaces
8. **Philosophy**: Sustainability, regional suppliers, certifications
9. **Contact**: Address and contact information
10. **Footer**: Quick links, legal info, contact details

### Backend API
All forms submit to MongoDB with the following endpoints:
- `POST /api/contact/restaurant` - Restaurant reservations
- `POST /api/contact/hotel` - Hotel booking inquiries
- `POST /api/contact/event` - Event inquiries
- `POST /api/contact/meeting` - Meeting room inquiries
- `POST /api/newsletter` - Newsletter subscriptions

### Technical Stack
- **Framework**: Next.js 14.2.3
- **Styling**: Tailwind CSS 3.4.1 with custom luxury design tokens
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Animations**: Framer Motion 11.18.0
- **Database**: MongoDB 6.6.0
- **Icons**: Lucide React 0.516.0
- **Fonts**: Google Fonts (Playfair Display, Inter)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB running on localhost:27017
- Yarn package manager

### Installation

1. Clone the repository and install dependencies:
```bash
yarn install
```

2. Environment variables are already configured in `.env`:
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=militaerkantine
NEXT_PUBLIC_BASE_URL=https://your-domain.com
CORS_ORIGINS=*
```

3. Start the development server:
```bash
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
/app
├── app/
│   ├── api/
│   │   └── [[...path]]/
│   │       └── route.js          # API endpoints for forms
│   ├── page.js                   # Main homepage
│   ├── layout.js                 # Root layout with metadata
│   ├── globals.css               # Global styles & design tokens
│   └── providers.js              # React Query provider
├── components/
│   ├── layout/
│   │   ├── Header.js            # Navigation with mega menus
│   │   └── LanguageSwitcher.js  # Language selector
│   └── ui/                       # shadcn/ui components
├── lib/
│   ├── i18n/
│   │   ├── translations.js      # Translation dictionary (DE, EN, FR, IT, ZH)
│   │   └── LanguageContext.js   # i18n context & hooks
│   └── utils/
├── tailwind.config.js            # Tailwind configuration
└── package.json
```

## 🎨 Design Tokens

### Colors (Dark Mode)
```css
--background: 0 0% 12%        /* Deep charcoal */
--foreground: 30 8% 95%       /* Off-white */
--primary: 42 88% 62%         /* Luxury gold */
--accent: 42 88% 62%          /* Gold accent */
```

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

## 🌍 Internationalization (i18n)

The website supports 5 languages with complete translations:

```javascript
import { useLanguage } from '@/lib/i18n/LanguageContext';

const { t, language, changeLanguage } = useLanguage();

// Usage
<h1>{t('hero.title')}</h1>
```

### Adding New Translations
Edit `/lib/i18n/translations.js` and add keys for each language:
```javascript
export const translations = {
  de: { key: 'German translation' },
  en: { key: 'English translation' },
  // ... etc
}
```

## 📱 Responsive Design

- **Mobile**: < 768px (hamburger menu, stacked layout)
- **Tablet**: 768px - 1024px 
- **Desktop**: > 1024px (mega menus, multi-column layouts)

## 🔌 API Endpoints

### Restaurant Reservation
```bash
POST /api/contact/restaurant
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+41 79 123 45 67",
  "date": "2025-06-15",
  "time": "19:00",
  "guests": 4,
  "message": "Window table if possible"
}
```

### Hotel Inquiry
```bash
POST /api/contact/hotel
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+41 79 123 45 67",
  "checkin": "2025-06-15",
  "checkout": "2025-06-18",
  "roomType": "Tower Room",
  "guests": 2,
  "message": "Anniversary celebration"
}
```

## 🎯 Key Features for Production

✅ **SEO Optimized**: Proper metadata, Open Graph tags
✅ **Performance**: Image optimization, lazy loading
✅ **Accessibility**: WCAG AA compliant design
✅ **Mobile-First**: Fully responsive on all devices
✅ **Modern Stack**: Latest Next.js, React, and Tailwind
✅ **Type Safety**: UUID for all database IDs (no MongoDB ObjectID issues)
✅ **CORS Enabled**: API accessible from any domain
✅ **Error Handling**: Comprehensive error catching

## 🚀 Deployment

The site is configured for deployment with:
- Next.js App Router
- MongoDB connection pooling
- Environment variable support
- CORS handling

## 📝 Future Enhancements (Phase 2)

These integrations are ready to be implemented:

1. **CRM Integration**: HubSpot or Salesforce
2. **Analytics**: Google Analytics 4
3. **Payment Gateway**: Stripe, PayPal, Twint
4. **Newsletter Service**: Mailchimp, SendGrid, or Brevo
5. **Email Notifications**: Send confirmations for form submissions
6. **Booking System**: Real-time availability and booking
7. **Content Management**: Admin panel for managing content
8. **Additional Pages**: Individual pages for each room type, menu items, etc.

## 🛠 Development Commands

```bash
# Development server
yarn dev

# Production build
yarn build

# Start production server
yarn start
```

## 📄 License

© 2025 Militärkantine St.Gallen AG. All rights reserved.

## 🤝 Support

For questions or support, contact: info@militaerkantine.ch

---

**Built with ❤️ using Next.js, Tailwind CSS, and shadcn/ui**
