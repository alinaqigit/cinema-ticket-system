# Cinema Ticket System - FAQ & Troubleshooting Guide

## Frequently Asked Questions (FAQ)

### General Questions

#### Q: What is this project?

A: Cinema Ticket System is a ticket management application built with Next.js
that implements a priority-based queue system for cinema ticket reservations.

#### Q: Who should use this?

A: Cinema managers, ticket booth staff, and administrators who need to manage
ticket reservations with priority-based customer classes.

#### Q: Is this production-ready?

A: No, this is a demo/learning project. It needs proper database,
authentication, and security improvements before production use.

#### Q: Can I modify and extend it?

A: Yes! The code is modular and designed to be extended. Check
DEVELOPER_GUIDE.md for patterns.

#### Q: What technologies does it use?

A: Next.js 16, React 19, TypeScript, Tailwind CSS, and jsPDF.

---

### Installation Questions

#### Q: How do I install dependencies?

A: Run `npm install` in the project directory.

#### Q: Which Node version do I need?

A: Node.js 18.x or higher.

#### Q: Can I use yarn or pnpm?

A: Yes, but package-lock.json is for npm. Adjust versions accordingly if using
other managers.

#### Q: What if `npm install` fails?

A:

```bash
# Clear cache
npm cache clean --force

# Remove node_modules and lock file
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

### Running the Application

#### Q: How do I start the development server?

A: Run `npm run dev` and open http://localhost:3000 in your browser.

#### Q: The dev server is really slow. How do I speed it up?

A:

```bash
# Clear Next.js cache
rm -rf .next

# Restart dev server
npm run dev
```

#### Q: Can I use a different port?

A: Yes: `npm run dev -- -p 3001`

#### Q: How do I build for production?

A:

```bash
npm run build       # Build
npm start          # Start production server
```

#### Q: What if the build fails?

A: Check for TypeScript errors:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

### Authentication Questions

#### Q: What are the test credentials?

A: | Email | Password | Role | |-------|----------|------| | admin@example.com |
admin | admin | | user@example.com | user123 | user | | manager@cinema.com |
manager456 | admin | | staff@cinema.com | staff789 | user |

#### Q: How do I add a new user?

A: Edit `data/users.csv`:

```csv
email,password,role
newemail@example.com,mypassword,admin
```

#### Q: Can I remove a user?

A: Yes, delete their line from `data/users.csv`.

#### Q: The login is not working. What do I check?

A:

1. Verify `data/users.csv` exists
2. Check email exactly matches (case-sensitive)
3. Check password is correct
4. Clear browser cookies: F12 → Application → Cookies → Delete all
5. Try private/incognito mode
6. Check terminal for error messages

#### Q: Why does my password need to be in plain text?

A: This is a demo app. For production, use bcrypt or similar hashing libraries.

---

### Feature Questions

#### Q: How many seats are available?

A: 160 seats per cinema center.

#### Q: Can I change the number of seats?

A: Yes, edit `app/admin/components/TicketRegister.tsx`:

```typescript
const TOTAL_SEATS = 160; // Change this
```

#### Q: What are priority classes?

A: Five-tier system (Diamond > Platinum > Gold > Silver > Bronze). Customers
within same tier are served FIFO.

#### Q: Can I add more priority classes?

A: Yes, follow the pattern in DEVELOPER_GUIDE.md "How to Add a New Priority
Class".

#### Q: How do I prevent tickets after a movie starts?

A: The app automatically checks movie start time. This is built-in:

```typescript
const movieHasStarted = selectedMovie
  ? new Date().getTime() >= new Date(selectedMovie.startTime).getTime()
  : false;

if (movieHasStarted) {
  alert("Cannot create tickets - the movie has already started!");
  return;
}
```

#### Q: Where are my tickets saved?

A: Currently only in memory during the session. Page refresh deletes them. Need
persistent storage for production.

#### Q: How do I export the queue?

A: Currently not built in, but you could add CSV export functionality.

---

### Database Questions

#### Q: What database does it use?

A: Currently CSV files (users.csv). This is not scalable for production.

#### Q: How do I add a real database?

A: Install Prisma:

```bash
npm install @prisma/client
npm install -D @prisma/cli
```

Then set up PostgreSQL or MongoDB connection.

#### Q: Can I use MongoDB instead of PostgreSQL?

A: Yes, both work with Prisma. Set DATABASE_URL accordingly.

#### Q: How do I back up my data?

A: Currently just copy `data/users.csv`. For production, set up automated
database backups.

---

## Troubleshooting Guide

### Error 1: "Port 3000 is already in use"

**Error Message**:

```
Error: listen EADDRINUSE :::3000
```

**Cause**: Another process is using port 3000

**Solutions**:

```bash
# Solution 1: Kill existing process (macOS/Linux)
lsof -i :3000
kill -9 <PID>

# Solution 2: Kill existing process (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Solution 3: Use different port
npm run dev -- -p 3001
```

---

### Error 2: "Cannot find module '@/lib/auth'"

**Error Message**:

```
Module not found: Can't resolve '@/lib/auth'
```

**Cause**: Path alias not working or file missing

**Solutions**:

```bash
# Verify file exists
ls -la lib/auth.ts

# Verify tsconfig.json paths
cat tsconfig.json | grep -A 5 '"paths"'

# Rebuild
rm -rf .next
npm run build
```

---

### Error 3: "Login always fails"

**Symptoms**: Can't login even with correct credentials

**Debugging Steps**:

1. **Check CSV file**:

   ```bash
   cat data/users.csv
   ```

   Verify format: `email,password,role`

2. **Check for extra spaces**:

   ```bash
   # Look for hidden spaces
   cat -A data/users.csv
   ```

3. **Check file encoding**:

   ```bash
   file data/users.csv
   # Should say: ASCII text
   ```

4. **Check browser console** (F12):
   - Look for JavaScript errors
   - Check Network tab for failed requests

5. **Check server terminal**:
   - Look for error messages in npm output

6. **Try incognito mode**:
   - Eliminates browser extension issues

---

### Error 4: "Page styling looks broken"

**Symptoms**: No colors, buttons look unstyled, layout broken

**Causes**: Tailwind CSS not processed

**Solutions**:

```bash
# Clear cache and rebuild
rm -rf .next
npm run build

# If still broken, reinstall Tailwind
npm install -D tailwindcss
npm install -D @tailwindcss/postcss

# Restart dev server
npm run dev
```

---

### Error 5: "Tickets disappear after page refresh"

**Why This Happens**: Queue stored only in memory, not persisted

**Is This a Bug?** No, it's expected. For permanent storage:

1. Add a database (PostgreSQL/MongoDB)
2. Save tickets when created
3. Load from database on page load

---

### Error 6: "TypeScript compilation errors"

**Example Error**:

```
Type 'string' is not assignable to type 'TicketClass'
```

**How to Fix**:

```bash
# Check all TypeScript errors
npx tsc --noEmit

# Fix errors in your code, then rebuild
npm run build
```

**Common Fixes**:

- Add type annotations: `const x: TicketClass = "Diamond"`
- Use `.as` casting: `value as TicketClass`
- Check exhaustiveness in switch statements

---

### Error 7: "Linting fails"

**Error**: `npm run lint` reports errors

**Solutions**:

```bash
# View all lint errors
npm run lint

# Auto-fix many issues
npm run lint -- --fix

# Fix specific file
npx eslint app/page.tsx --fix
```

---

### Error 8: "Movies not showing up"

**Symptoms**: Movie dropdown is empty

**Debugging**:

```typescript
// Add to CenterManager.tsx to debug
console.log("Available movies:", movies);
console.log("Selected center:", selectedCenter);

// Check if movie creation works
// Go to /admin/add-movie
```

---

### Error 9: "Admin dashboard requires login but I clicked logout"

**Why**: AuthProvider loads user on mount

**Solution**: Hard refresh to clear cache

```
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (macOS)
```

---

### Error 10: "Build size is too large"

**Error**: `npm run build` shows large bundle

**Solutions**:

```bash
# Analyze bundle
npm install -D @next/bundle-analyzer

# Update next.config.ts
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})
module.exports = withBundleAnalyzer({})

# Run analysis
ANALYZE=true npm run build
```

**Common optimizations**:

- Remove unused dependencies
- Use dynamic imports for large components
- Code splitting for routes

---

## Performance Issues

### Issue 1: App loads slowly

**Check**:

1. Browser DevTools Network tab (F12)
2. Look for slow requests
3. Check console for warnings

**Solutions**:

```bash
# Build in production mode to test actual performance
npm run build
npm start
```

### Issue 2: Queue operations are slow

**Cause**: Priority queue sorts entire array on each insert (O(n log n))

**Fix for production**: Use proper heap implementation (O(log n))

```typescript
// Current: sorts entire array
this.items.sort((a, b) => {...})

// Better: use heap or binary search insertion
// Left as exercise for production implementation
```

---

## Security Issues

### Issue 1: "Users.csv is exposed"

**Severity**: High - Contains all passwords

**Why**: Not suitable for production

**Fix**:

1. Move to database
2. Use password hashing (bcrypt)
3. Use environment variables
4. Add .gitignore: `data/users.csv`

### Issue 2: "No HTTPS"

**Severity**: Medium for local, High for production

**Fix**:

- Localhost is fine for development
- Use Let's Encrypt for production
- Platform like Vercel handles this

### Issue 3: "No rate limiting"

**Severity**: Medium - User enumeration vulnerability

**Fix**: Add rate limiting middleware

```typescript
import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 requests per 15 minutes
});

app.post("/login", limiter, loginHandler);
```

---

## Common Questions During Development

### Q: The page is blank after login

A: Check the browser console (F12) for JavaScript errors. Also check that you
have the correct role for accessing admin pages.

### Q: I changed a file but the app didn't update

A: Try hard refresh: `Ctrl+Shift+R`

### Q: I want to add a new field to tickets

A: Update the Ticket type in `lib/PriorityQueueImplementation.ts`, then update
components that create tickets.

### Q: How do I debug the priority queue sorting?

A: Add console logging:

```typescript
queue.push(ticket);
console.log("Queue after push:", queue.toArray());
```

### Q: Can I export the entire queue to PDF?

A: Currently only individual seating plans exist. Add bulk export feature using
jsPDF.

---

## Resources

### Documentation Files

- **DOCUMENTATION.md** - Complete project documentation
- **API_REFERENCE.md** - API endpoints and data models
- **QUICK_START.md** - Quick start guide
- **DEVELOPER_GUIDE.md** - For developers adding features

### External Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## Reporting Issues

### When Filing a Bug Report Include

1. **Steps to reproduce**
   - What did you do?
   - What was the expected result?
   - What was the actual result?

2. **Environment**

   ```bash
   node --version      # e.g., v20.0.0
   npm --version       # e.g., 8.0.0
   npm list next       # Check Next.js version
   ```

3. **Error message**
   - Full error text from browser console
   - Or terminal output

4. **Screenshots/Screen recording**
   - Visual issues are easier to diagnose with images

---

## Getting Help

### Support Channels

1. Check this FAQ first
2. Review documentation files
3. Check GitHub issues if applicable
4. Post detailed question with reproducible example

### Creating Good Questions

- Specific: "Login fails with error X" (not "it doesn't work")
- Reproducible: Include steps to reproduce
- Minimal: Share minimal code example
- Context: Show what you've tried already

---

## Version Information

This documentation is for:

- **Project**: Cinema Ticket System v0.1.0
- **Created**: December 2025
- **Last Updated**: April 26, 2026
- **Next.js**: 16.0.8
- **React**: 19.2.1
- **TypeScript**: 5.x

---

## Changelog

### v0.1.0 (Initial Release)

- Basic authentication system
- Priority queue implementation
- Cinema center management
- Ticket creation and management
- Movie timing system
- PDF seating plan generation

---

## Quick Fixes Checklist

When something breaks, try this in order:

- [ ] Check browser console for errors (F12)
- [ ] Check server terminal output
- [ ] Hard refresh browser (Ctrl+Shift+R)
- [ ] Try in incognito/private mode
- [ ] Clear npm cache: `npm cache clean --force`
- [ ] Clear Next.js cache: `rm -rf .next`
- [ ] Reinstall dependencies: `npm ci`
- [ ] Restart dev server
- [ ] Check internet connection (if making API calls)
- [ ] Try on different browser

---

## Still Stuck?

1. Check DOCUMENTATION.md for detailed explanations
2. Check DEVELOPER_GUIDE.md for code patterns
3. Review source code comments
4. Search error message online
5. Try creating minimal reproduction example
6. Ask for help with specific, reproducible example

---

**Last Updated**: April 26, 2026 **Maintainer**: Cinema Ticket System Team
