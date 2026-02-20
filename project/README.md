# GroceryPro - Modern Grocery Management System

A comprehensive, full-stack grocery management system built with React, TypeScript, Tailwind CSS, and Supabase. Features a beautiful 3D animated hero page, complete CRUD operations, and real-time inventory tracking.

## Features

### 1. Landing Page
- Modern 3D animated hero section with floating product icons
- Interactive mouse-tracking parallax effects
- Smooth gradient backgrounds with glassmorphism effects
- Responsive design for all screen sizes

### 2. Authentication
- Secure email/password authentication via Supabase Auth
- Beautiful login/signup forms with animations
- Protected routes and session management
- User-specific data access control

### 3. Dashboard
- Real-time statistics cards showing:
  - Total Products
  - Total Categories
  - Total Orders
  - Total Revenue
- Low stock alerts
- Recent activity feed
- Quick stats overview
- Responsive grid layout

### 4. Product Management
- Complete CRUD operations (Create, Read, Update, Delete)
- Product image support
- Category assignment
- Price and quantity tracking
- Search and filter functionality
- Responsive table with action buttons

### 5. Category Management
- Create and manage product categories
- Beautiful card-based layout
- Edit and delete functionality
- Category descriptions

### 6. Order Management
- Create new orders with multiple products
- Customer information tracking
- Order status management (Pending, Processing, Completed, Cancelled)
- Detailed order view with line items
- Real-time inventory updates

### 7. Inventory Management
- Real-time stock level monitoring
- Color-coded stock status:
  - Red: Low stock (< 10 units)
  - Orange: Medium stock (10-49 units)
  - Green: In stock (50+ units)
- Quick stock adjustment buttons
- Filter by stock status
- Stock alerts and warnings

## Technology Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling and responsive design
- **Vite** - Build tool and dev server
- **Lucide React** - Icons

### Backend & Database
- **Supabase** - Backend as a service
  - PostgreSQL database
  - Authentication
  - Row Level Security (RLS)
  - Real-time subscriptions

## Database Schema

### Tables
1. **categories**
   - category_id (UUID, Primary Key)
   - category_name (Text, Unique)
   - description (Text)
   - created_at, updated_at (Timestamps)

2. **products**
   - product_id (UUID, Primary Key)
   - product_name (Text)
   - category_id (UUID, Foreign Key)
   - price (Decimal)
   - quantity (Integer)
   - image_url (Text)
   - description (Text)
   - created_at, updated_at (Timestamps)

3. **orders**
   - order_id (UUID, Primary Key)
   - customer_name (Text)
   - customer_email, customer_phone (Text)
   - total_amount (Decimal)
   - status (Text)
   - order_date (Timestamp)
   - created_by (UUID, Foreign Key to auth.users)
   - created_at, updated_at (Timestamps)

4. **order_items**
   - id (UUID, Primary Key)
   - order_id (UUID, Foreign Key)
   - product_id (UUID, Foreign Key)
   - quantity (Integer)
   - price (Decimal)
   - subtotal (Decimal)
   - created_at (Timestamp)

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier works)

### Step 1: Clone or Download the Project
```bash
cd project-directory
npm install
```

### Step 2: Set Up Supabase

1. Go to [https://supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for the project to be fully provisioned

### Step 3: Configure Environment Variables

1. In your Supabase dashboard, go to Settings > API
2. Copy your project URL and anon/public key
3. Update the `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 4: Database Setup

The database schema has already been created via Supabase migrations. The following tables are set up:
- categories
- products
- orders
- order_items

All tables have Row Level Security (RLS) enabled and proper policies configured.

### Step 5: Create Your First Admin User

1. Run the development server:
```bash
npm run dev
```

2. Open your browser to the provided URL (usually http://localhost:5173)
3. Click "Admin Login" or "Get Started"
4. Click "Don't have an account? Sign up"
5. Enter any email and password (minimum 6 characters)
6. Sign up to create your admin account

### Step 6: Add Sample Data

Once logged in, you can:
1. Go to Categories page and add some categories (e.g., "Fruits", "Vegetables", "Dairy")
2. Go to Products page and add products with prices and quantities
3. Create sample orders from the Orders page
4. Monitor inventory from the Inventory page

## Project Structure

```
src/
├── components/          # Reusable components
│   └── Layout.tsx       # Main layout with sidebar
├── contexts/            # React contexts
│   └── AuthContext.tsx  # Authentication context
├── lib/                 # Library configurations
│   └── supabase.ts      # Supabase client setup
├── pages/               # Page components
│   ├── LandingPage.tsx  # Hero landing page
│   ├── LoginPage.tsx    # Login/signup page
│   ├── Dashboard.tsx    # Dashboard with stats
│   ├── Products.tsx     # Product management
│   ├── Categories.tsx   # Category management
│   ├── Orders.tsx       # Order management
│   └── Inventory.tsx    # Inventory tracking
├── types/               # TypeScript types
│   └── database.ts      # Database type definitions
├── App.tsx              # Main app component
├── main.tsx             # App entry point
└── index.css            # Global styles
```

## Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run typecheck

# Linting
npm run lint
```

## Features Walkthrough

### Creating Products
1. Navigate to Products page
2. Click "Add Product" button
3. Fill in product details:
   - Name (required)
   - Category (optional)
   - Price (required)
   - Quantity (required)
   - Image URL (optional)
   - Description (optional)
4. Click "Add Product" to save

### Managing Orders
1. Navigate to Orders page
2. Click "New Order" button
3. Enter customer information
4. Add order items by selecting products and quantities
5. Click "Create Order"
6. Update order status using the dropdown in the table
7. Click the eye icon to view order details

### Monitoring Inventory
1. Navigate to Inventory page
2. View stock levels for all products
3. Use filter buttons to see:
   - All products
   - Low stock items
   - Medium stock items
   - In stock items
4. Use quick update buttons to adjust stock:
   - "-1" to decrease by 1
   - "+10" to increase by 10
   - "+50" to increase by 50

## Security Features

- Row Level Security (RLS) enabled on all tables
- Authentication required for all operations
- User-specific data access
- Secure password handling via Supabase Auth
- Environment variables for sensitive data

## Design Features

- Glassmorphism effects
- Smooth animations and transitions
- 3D parallax effects on landing page
- Gradient backgrounds
- Responsive design (mobile, tablet, desktop)
- Color-coded status indicators
- Hover effects and micro-interactions
- Professional color scheme (green, white, dark theme)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Build Errors
- Make sure all dependencies are installed: `npm install`
- Check that Node.js version is 18 or higher: `node --version`

### Database Connection Issues
- Verify your Supabase URL and anon key in `.env`
- Check that your Supabase project is running
- Ensure RLS policies are properly configured

### Authentication Issues
- Make sure you've created an account via the signup form
- Check browser console for any error messages
- Verify Supabase authentication is enabled in your project settings

## Future Enhancements

Potential features to add:
- Advanced analytics with Chart.js
- Product barcode scanning
- Export reports to PDF/Excel
- Email notifications for low stock
- Multi-user roles (Admin, Staff, Viewer)
- Product image upload to Supabase Storage
- Advanced search and filtering
- Sales forecasting
- Supplier management

## License

This project is provided as-is for educational and portfolio purposes.

## Credits

Built with modern web technologies:
- React
- TypeScript
- Tailwind CSS
- Supabase
- Vite
- Lucide Icons
