# GroceryPro - Quick Setup Guide

This guide will help you set up and run the Grocery Management System in under 10 minutes.

## Prerequisites Checklist

- [ ] Node.js 18 or higher installed
- [ ] A Supabase account (sign up at https://supabase.com - it's free!)
- [ ] A code editor (VS Code recommended)

## Step-by-Step Setup

### 1. Install Dependencies (1 minute)

Open your terminal in the project directory and run:

```bash
npm install
```

Wait for all packages to install.

### 2. Set Up Supabase (3 minutes)

#### Create a Supabase Project
1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Fill in:
   - Project name: `grocery-management`
   - Database password: (create a strong password - save it!)
   - Region: (choose closest to you)
4. Click "Create new project"
5. Wait 2-3 minutes for provisioning

#### Get Your API Keys
1. In your Supabase dashboard, click on Settings (gear icon)
2. Click on "API" in the left sidebar
3. You'll see two important values:
   - **Project URL** (looks like: https://xxxxx.supabase.co)
   - **anon public key** (a long string starting with "eyJ...")

### 3. Configure Environment Variables (1 minute)

1. Open the `.env` file in your project root
2. Replace the placeholder values with your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Save the file

### 4. Verify Database Setup (1 minute)

The database tables have already been created via migrations. To verify:

1. Go to your Supabase dashboard
2. Click on "Table Editor" in the left sidebar
3. You should see these tables:
   - categories
   - products
   - orders
   - order_items

If you don't see these tables, they will be created automatically when you first run the application.

### 5. Start the Application (1 minute)

In your terminal, run:

```bash
npm run dev
```

You should see output like:
```
VITE v5.4.8  ready in 500 ms

➜  Local:   http://localhost:5173/
```

### 6. Create Your Admin Account (1 minute)

1. Open your browser to http://localhost:5173
2. You'll see the beautiful landing page with 3D animations
3. Click "Admin Login" or "Get Started"
4. Click "Don't have an account? Sign up"
5. Enter:
   - Email: your email address
   - Password: at least 6 characters
6. Click "Sign Up"
7. You'll be automatically logged in!

### 7. Add Your First Data (2 minutes)

#### Add Categories
1. Click "Categories" in the sidebar
2. Click "Add Category"
3. Add a few categories like:
   - Fruits
   - Vegetables
   - Dairy
   - Bakery
   - Beverages

#### Add Products
1. Click "Products" in the sidebar
2. Click "Add Product"
3. Fill in the details:
   - Product Name: "Apple"
   - Category: "Fruits"
   - Price: 1.99
   - Quantity: 100
   - Description: "Fresh red apples"
4. Add a few more products

#### Create an Order
1. Click "Orders" in the sidebar
2. Click "New Order"
3. Enter customer details
4. Select products and quantities
5. Click "Create Order"

### 8. Explore the Dashboard

1. Click "Dashboard" in the sidebar
2. You'll see:
   - Statistics cards with your data
   - Recent activity
   - Quick stats
   - Low stock alerts (if any)

## Quick Tips

### Using Image URLs
For product images, you can use:
- Stock photo websites like Pexels or Unsplash
- Example: `https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg`

### Managing Inventory
- Go to Inventory page to quickly update stock levels
- Use the filter buttons to see low stock items
- Click the +10 or +50 buttons for fast restocking

### Order Status
You can change order status directly from the orders table:
- Pending → Processing → Completed
- Or mark as Cancelled if needed

## Troubleshooting

### Problem: "Missing Supabase environment variables" error
**Solution:** Make sure your `.env` file has the correct Supabase URL and anon key without quotes.

### Problem: Can't create an account
**Solution:**
- Check your Supabase project is fully provisioned (green status)
- Verify your .env file has correct credentials
- Check browser console for specific error messages

### Problem: Tables not showing data
**Solution:**
- Make sure you're logged in
- Check that RLS policies are enabled (they should be automatic)
- Try refreshing the page

### Problem: Build fails
**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Problem: Port 5173 already in use
**Solution:**
- Stop any other Vite/React apps running
- Or change the port in `vite.config.ts`

## Production Deployment

### Build for Production
```bash
npm run build
```

The built files will be in the `dist` folder.

### Deploy Options
You can deploy to:
- **Vercel** (recommended): Connect your Git repo, it auto-deploys
- **Netlify**: Drag and drop the `dist` folder
- **Supabase Hosting**: Use Supabase's built-in hosting
- **Any static hosting service**

Remember to set your environment variables in your hosting provider's dashboard!

## Next Steps

Now that you're set up:

1. **Customize the design**: Edit colors in Tailwind classes
2. **Add more features**: Check the Future Enhancements section in README.md
3. **Add real product data**: Import your actual inventory
4. **Set up backups**: Use Supabase's automated backups
5. **Invite team members**: Set up additional user accounts

## Need Help?

- Check the main README.md for detailed documentation
- Review Supabase documentation at https://supabase.com/docs
- Check browser console for error messages
- Verify all environment variables are set correctly

## Success Checklist

- [ ] Application running on http://localhost:5173
- [ ] Successfully created an account
- [ ] Can see the dashboard with statistics
- [ ] Added at least one category
- [ ] Added at least one product
- [ ] Created at least one order
- [ ] Can view and manage inventory

Congratulations! Your Grocery Management System is now fully operational! 🎉
