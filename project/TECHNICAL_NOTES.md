# Technical Notes for Developers

This document provides technical details about the Grocery Management System architecture and implementation.

## Architecture Overview

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **State Management**: React Context API (AuthContext)
- **Routing**: Client-side routing via state management
- **Styling**: Tailwind CSS with custom animations
- **Build Tool**: Vite

### Backend Architecture
- **BaaS**: Supabase (Backend as a Service)
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth (email/password)
- **API**: Auto-generated REST and GraphQL APIs via Supabase

## Database Design

### Schema Principles
1. **UUID Primary Keys**: All tables use UUID for better security and scalability
2. **Timestamps**: Created_at and updated_at for audit trails
3. **Soft Deletes**: Not implemented (hard deletes used)
4. **Foreign Keys**: Proper relationships with cascade rules
5. **Indexes**: Added on frequently queried columns

### Relationships
```
categories (1) ──< (many) products
products (1) ──< (many) order_items
orders (1) ──< (many) order_items
auth.users (1) ──< (many) orders
```

### Row Level Security (RLS)

All tables have RLS enabled with policies:

```sql
-- Example policy structure
CREATE POLICY "policy_name"
  ON table_name
  FOR operation
  TO authenticated
  USING (condition)
  WITH CHECK (condition);
```

**Security Model**:
- Only authenticated users can access data
- All CRUD operations require authentication
- Policies validate user session via `auth.uid()`

## Component Structure

### Page Components
Each page is a standalone component with:
- Local state management
- Data fetching via Supabase client
- CRUD operations
- Error handling
- Loading states

### Layout Component
- Responsive sidebar navigation
- Mobile menu with overlay
- Active route highlighting
- User session display
- Logout functionality

### Context Providers
- **AuthContext**: Manages authentication state globally
- Provides: user, session, loading, signIn, signUp, signOut

## Data Flow

### Authentication Flow
```
User Action → AuthContext → Supabase Auth → Session Storage → UI Update
```

### CRUD Operations Flow
```
User Action → Component Handler → Supabase Client → Database → UI Refresh
```

## Key Technical Decisions

### 1. Why Supabase?
- Rapid development with instant APIs
- Built-in authentication
- Real-time capabilities (not used but available)
- Excellent TypeScript support
- Free tier suitable for projects

### 2. Why Context API over Redux?
- Simpler for authentication state
- Smaller bundle size
- Sufficient for this app's complexity
- Easier learning curve

### 3. Why Client-Side Routing over React Router?
- Simplified implementation
- Reduced dependencies
- Sufficient for single-page navigation
- Easy to migrate to React Router if needed

### 4. Why Tailwind CSS?
- Rapid UI development
- Consistent design system
- Small production bundle (with purge)
- Great documentation
- Easy customization

## Performance Optimizations

### Implemented
1. **Vite**: Fast HMR and optimized builds
2. **Lazy Loading**: Components loaded on demand
3. **Tailwind Purge**: Unused CSS removed in production
4. **Index Usage**: Database queries optimized with indexes
5. **Memoization**: Use of React hooks for expensive computations

### Future Optimizations
1. React Query for caching and request deduplication
2. Virtual scrolling for large product lists
3. Image optimization and lazy loading
4. Service worker for offline support
5. Bundle splitting per route

## Security Considerations

### Current Security Measures
1. **RLS Policies**: Database-level security
2. **Authentication Required**: No public access to data
3. **Environment Variables**: Sensitive data not in code
4. **HTTPS**: Enforced by Supabase
5. **Input Validation**: Client-side validation

### Security Improvements for Production
1. Rate limiting on API calls
2. CSRF protection
3. SQL injection prevention (handled by Supabase)
4. XSS prevention (React handles this)
5. Content Security Policy headers
6. Regular security audits
7. Password strength requirements
8. Account lockout after failed attempts
9. 2FA support

## API Integration

### Supabase Client Usage

```typescript
// Select
const { data, error } = await supabase
  .from('table')
  .select('*')
  .eq('column', value);

// Insert
const { data, error } = await supabase
  .from('table')
  .insert([{ column: value }]);

// Update
const { data, error } = await supabase
  .from('table')
  .update({ column: value })
  .eq('id', id);

// Delete
const { error } = await supabase
  .from('table')
  .delete()
  .eq('id', id);
```

### Error Handling Pattern

```typescript
try {
  const { data, error } = await supabase.from('table').select();
  if (error) throw error;
  // Handle success
} catch (error) {
  console.error('Error:', error);
  // Show user-friendly message
}
```

## Type Safety

### Database Types
- Generated types in `src/types/database.ts`
- Provides intellisense and compile-time checks
- Matches Supabase schema exactly

### Component Props
- All component props typed with interfaces
- Strict TypeScript config enabled
- No implicit any types

## Testing Strategies

### Manual Testing Checklist
- [ ] User can sign up
- [ ] User can sign in
- [ ] User can sign out
- [ ] Create operations work
- [ ] Read operations work
- [ ] Update operations work
- [ ] Delete operations work
- [ ] Search/filter functions work
- [ ] Responsive design works
- [ ] Loading states display correctly
- [ ] Error messages display correctly

### Automated Testing (Future)
1. **Unit Tests**: Jest + React Testing Library
2. **Integration Tests**: Test component interactions
3. **E2E Tests**: Playwright or Cypress
4. **API Tests**: Supabase client mocking

## Common Development Tasks

### Adding a New Page
1. Create component in `src/pages/`
2. Add to navigation in `Layout.tsx`
3. Add route case in `App.tsx`
4. Add icon from Lucide React

### Adding a New Database Table
1. Create migration in Supabase dashboard
2. Enable RLS
3. Add policies
4. Update `database.ts` types
5. Create page component

### Modifying Styles
1. Use Tailwind classes
2. Follow existing color scheme
3. Maintain responsive breakpoints
4. Test on mobile devices

## Browser Compatibility

### Supported Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Polyfills Required
None - modern browsers only

## Environment Variables

### Required Variables
```env
VITE_SUPABASE_URL=         # Supabase project URL
VITE_SUPABASE_ANON_KEY=    # Supabase anon/public key
```

### Variable Naming Convention
- Prefix with `VITE_` for Vite to expose to client
- Use SCREAMING_SNAKE_CASE
- Never commit actual values to git

## Build Configuration

### Development Build
```bash
npm run dev
```
- Fast HMR
- Source maps
- No optimization

### Production Build
```bash
npm run build
```
- Minification
- Tree shaking
- CSS purging
- Asset optimization

### Build Output
```
dist/
├── assets/
│   ├── index-[hash].css
│   └── index-[hash].js
└── index.html
```

## Deployment Checklist

### Pre-Deployment
- [ ] Run `npm run build`
- [ ] Test production build locally
- [ ] Set environment variables in hosting
- [ ] Verify Supabase project is in production mode
- [ ] Test all features in production build
- [ ] Check mobile responsiveness
- [ ] Verify all images load
- [ ] Test authentication flow

### Post-Deployment
- [ ] Verify site is accessible
- [ ] Test user signup/signin
- [ ] Create test data
- [ ] Monitor error logs
- [ ] Set up analytics (optional)

## Troubleshooting Common Issues

### Issue: RLS Policies Blocking Queries
**Solution**:
- Verify user is authenticated
- Check policy conditions match your use case
- Test policies in Supabase SQL editor

### Issue: TypeScript Errors
**Solution**:
- Run `npm run typecheck`
- Verify types in `database.ts` match schema
- Check for missing required props

### Issue: Build Failures
**Solution**:
- Clear `node_modules` and reinstall
- Check for TypeScript errors
- Verify all imports are correct

### Issue: Slow Database Queries
**Solution**:
- Add indexes on frequently queried columns
- Use `.select()` to only fetch needed columns
- Implement pagination for large datasets

## Performance Metrics

### Target Metrics
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: > 90

### Current Bundle Size
- CSS: ~35KB (gzipped: 6KB)
- JS: ~339KB (gzipped: 93KB)

## Code Style Guide

### TypeScript
- Use functional components
- Use hooks over class components
- Prefer `const` over `let`
- Use descriptive variable names
- Add JSDoc comments for complex functions

### React
- One component per file (except small helpers)
- Props destructuring in function parameters
- Use TypeScript interfaces for props
- Handle loading and error states

### CSS/Tailwind
- Mobile-first responsive design
- Use Tailwind classes over custom CSS
- Group related classes together
- Use consistent spacing scale (4, 6, 8, 12, etc.)

## Contributing Guidelines

### Before Submitting Changes
1. Test thoroughly
2. Run type checking: `npm run typecheck`
3. Run linting: `npm run lint`
4. Test build: `npm run build`
5. Write clear commit messages

### Code Review Checklist
- [ ] Follows existing patterns
- [ ] Types are properly defined
- [ ] Error handling is present
- [ ] Loading states are handled
- [ ] Responsive design works
- [ ] No console errors
- [ ] No ESLint warnings

## Resources

### Documentation
- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Vite Docs](https://vitejs.dev/guide)

### Tools
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Supabase Studio](https://supabase.com/docs/guides/platform/studio)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

## Contact & Support

For technical questions:
1. Check this documentation
2. Review Supabase documentation
3. Check browser console for errors
4. Review application logs

---

Last Updated: 2024
Version: 1.0.0
