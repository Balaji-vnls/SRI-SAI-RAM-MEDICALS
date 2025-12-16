# SRI SAI RAM MEDICALS - Medical Shop Website

A full-stack dynamic website for SRI SAI RAM MEDICALS pharmacy, built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

### 🏥 Core Functionality
- **Dynamic Medicine Catalog** - Browse medicines by categories (Tablets, Syrups, Injections, Medical Devices, Baby Care, Personal Care)
- **Search & Filter** - Real-time search by medicine name/brand with category and price filters
- **Order Management** - Simple order placement without user registration
- **Prescription Upload** - Upload prescription images/PDFs with orders
- **Responsive Design** - Mobile-first design optimized for all devices

### 🎯 Key Pages
- **Home Page** - Hero section, quick search, featured categories, operating hours
- **Medicine Catalog** - Dynamic medicine listing with search and filters
- **Order Page** - Shopping cart functionality and order form
- **About Us** - Company information, values, and certifications
- **Contact Us** - Contact information, form, and location details

### 🛠️ Technical Features
- **No Authentication Required** - Public access for customers
- **RESTful API** - Clean API endpoints for medicines, orders, and categories
- **File Upload** - Prescription image/PDF upload with validation
- **Real-time Updates** - Dynamic content management
- **Form Validation** - Client and server-side validation
- **Error Handling** - Comprehensive error handling and user feedback

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone <repository-url>
cd sri-sai-ram-medicals
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/srisairammedicals
NODE_ENV=development

# Optional: Email Configuration for notifications
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Optional: WhatsApp Configuration
WHATSAPP_NUMBER=919876543210
```

### 4. Database Setup
Start MongoDB service and seed the database with sample data:
```bash
# Seed database with sample medicines
node scripts/seed-data.js
```

### 5. Create Upload Directories
```bash
mkdir -p uploads/prescriptions
```

### 6. Start the Application
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
sri-sai-ram-medicals/
├── models/                 # MongoDB schemas
│   ├── Medicine.js        # Medicine model
│   └── Order.js           # Order model
├── routes/                # API routes
│   ├── medicines.js       # Medicine endpoints
│   ├── orders.js          # Order endpoints
│   └── categories.js      # Category endpoints
├── public/                # Static files
│   ├── css/              # Stylesheets
│   ├── js/               # Client-side JavaScript
│   ├── index.html        # Home page
│   ├── catalog.html      # Medicine catalog
│   ├── order.html        # Order page
│   ├── about.html        # About page
│   └── contact.html      # Contact page
├── scripts/              # Utility scripts
│   └── seed-data.js      # Database seeding
├── uploads/              # File uploads
│   └── prescriptions/    # Prescription images
├── server.js             # Main server file
├── package.json          # Dependencies
└── README.md            # Documentation
```

## API Endpoints

### Medicines
- `GET /api/medicines` - Get all medicines with search/filter
- `GET /api/medicines/:id` - Get medicine by ID
- `GET /api/medicines/categories/list` - Get available categories

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order by ID

### Categories
- `GET /api/categories` - Get categories with medicine count

## Usage Guide

### For Customers

1. **Browse Medicines**
   - Visit the home page and use quick search
   - Navigate to catalog for detailed browsing
   - Use filters to find specific medicines

2. **Place Order**
   - Add medicines to cart from catalog
   - Fill customer information on order page
   - Upload prescription if required
   - Submit order request

3. **Contact**
   - Use contact page for inquiries
   - WhatsApp integration for quick support
   - Phone and email contact options

### For Admin (Backend Management)

The current version includes API endpoints for admin functionality. A separate admin dashboard can be built using these APIs:

- Add/edit/delete medicines
- Update stock and prices
- View and manage orders
- Download prescriptions
- Toggle medicine visibility

## Customization

### Branding
- Update logo and colors in CSS files
- Modify company information in HTML files
- Update contact details and address

### Content
- Edit medicine categories in the Medicine model
- Update operating hours in HTML (Currently: Monday-Sunday 9:00 AM - 8:00 PM)
- Modify about us content and services

### Current Configuration
- **Address**: OPP GOVT HOSPITAL, RAILWAY STN ROAD, KAMASAMUDRAM PIN-563129
- **GPS Coordinates**: 12°52'40.5"N 78°11'58.3"E (12.8779167, 78.1995278)
- **Phone**: +91 831 055 2104
- **Operating Hours**: Monday-Sunday 9:00 AM - 8:00 PM

### Styling
- Medical color palette (blue, green, white)
- Responsive design with mobile-first approach
- Professional pharmacy-style typography

## Deployment

### Production Checklist
1. Set up production MongoDB database
2. Configure environment variables
3. Set up file upload storage (local or cloud)
4. Configure email service for notifications
5. Set up SSL certificate
6. Configure reverse proxy (nginx)

### Deployment Options
- **Cloud Platforms**: Heroku, DigitalOcean, AWS, Google Cloud
- **VPS**: Ubuntu/CentOS with PM2 process manager
- **Shared Hosting**: Node.js compatible hosting providers

## Security Features

- Input validation and sanitization
- File upload restrictions (type and size)
- CORS configuration
- Environment variable protection
- Error handling without sensitive data exposure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Create Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Email: info@srisairammedicals.com
- Phone: +91 831 055 2104
- WhatsApp: +91 831 055 2104
- Address: OPP GOVT HOSPITAL, RAILWAY STN ROAD, KAMASAMUDRAM PIN-563129
- GPS: 12°52'40.5"N 78°11'58.3"E (12.8779167, 78.1995278)

---

**SRI SAI RAM MEDICALS** - Your Trusted Neighborhood Pharmacy