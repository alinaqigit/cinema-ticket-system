# Cinema Ticket System - Complete Documentation

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Key Components](#key-components)
6. [Installation & Setup](#installation--setup)
7. [Running the Application](#running-the-application)
8. [User Guide](#user-guide)
9. [Architecture](#architecture)
10. [Database & Data Management](#database--data-management)
11. [Authentication System](#authentication-system)
12. [Priority Queue Algorithm](#priority-queue-algorithm)
13. [API Routes & Actions](#api-routes--actions)
14. [Styling & UI](#styling--ui)
15. [Deployment](#deployment)
16. [Troubleshooting](#troubleshooting)

---

## Project Overview

The **Cinema Ticket System** is a Next.js-based web application designed to
manage movie ticket reservations with a priority-based queueing system. The
system allows admins to:

- Manage multiple cinema centers
- Create and manage movie screenings
- Register ticket reservations with priority classes
- Monitor queue status with real-time seat availability
- Handle priority-based customer tickets (Diamond, Platinum, Gold, Silver,
  Bronze)
- Generate seating plan PDFs
- Track movie timing and status

### Purpose

This system simplifies cinema operations by implementing a sophisticated
priority queue algorithm that ensures customers with higher membership tiers are
served first while maintaining fairness within each priority level (FIFO
ordering).

---

## Features

### Core Features

- **🔐 Authentication System**
  - User login with email and password
  - Role-based access control (Admin vs User)
  - Session management
  - Secure password verification against CSV data

- **🎬 Movie Management**
  - Add, edit, and manage movies
  - Set movie start times and duration
  - Track real-time movie status (not-started, playing, ended)
  - Display movie details on admin dashboard

- **🎫 Ticket Management**
  - Create tickets with different priority classes
  - Priority-based queue management
  - Real-time seat availability tracking (160 seats per cinema)
  - Mock ticket purchase simulation
  - Prevent ticket creation after movie has started

- **🏢 Cinema Center Management**
  - Multiple cinema center support
  - Movie selection per center
  - Queue management per center/movie combination

- **📊 Priority Queue System**
  - Five-tier priority system (Diamond > Platinum > Gold > Silver > Bronze)
  - FIFO ordering within same priority level
  - Real-time queue updates
  - Queue status visualization

- **📄 PDF Generation**
  - Seating plan PDF export
  - Visual representation of seat allocations

---

## Tech Stack

### Frontend

- **Framework**: Next.js 16.0.8 (React 19.2.1)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 4.x
- **PDF Generation**: jsPDF 3.0.4
- **UI Components**: Custom React components

### Backend

- **Runtime**: Node.js (via Next.js)
- **Server Actions**: Next.js Server Actions (for authentication)
- **Data Storage**: CSV files (users.csv)

### Development Tools

- **Build Tool**: Next.js built-in build system
- **Linter**: ESLint 9.x
- **Post-processing**: PostCSS with Tailwind
- **Package Manager**: npm

---

## Project Structure

```
cinema-ticket-system/
├── app/                          # Next.js App Router directory
│   ├── actions/                  # Server actions
│   │   └── auth.ts              # Authentication server actions
│   ├── admin/                    # Admin dashboard pages
│   │   ├── page.tsx             # Main admin dashboard
│   │   ├── components/          # Admin-specific components
│   │   │   ├── CenterManager.tsx    # Cinema center selector
│   │   │   ├── MovieTimer.tsx       # Movie status display
│   │   │   └── TicketRegister.tsx   # Ticket creation form
│   │   ├── add-movie/           # Add movie page
│   │   │   └── page.tsx
│   │   └── edit-movie/          # Edit movie page
│   │       └── page.tsx
│   ├── components/              # Global components
│   │   └── NavBar.tsx           # Navigation bar
│   ├── login/                   # Login page
│   │   └── page.tsx
│   ├── providers/               # Context providers
│   │   └── AuthProvider.tsx     # Authentication context
│   ├── layout.tsx               # Root layout component
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
├── lib/                         # Utility functions and libraries
│   ├── auth.ts                  # Authentication utilities
│   ├── csv.ts                   # CSV parsing utilities
│   ├── movieUtils.ts            # Movie status utilities
│   ├── PriorityQueueImplementation.ts  # Priority queue data structure
│   └── seatingPlanPdf.ts        # PDF generation utilities
├── data/                        # Data files
│   └── users.csv               # User credentials and roles
├── public/                      # Static assets
├── config files
│   ├── package.json            # Project dependencies
│   ├── tsconfig.json           # TypeScript configuration
│   ├── next.config.ts          # Next.js configuration
│   ├── eslint.config.mjs        # ESLint configuration
│   └── postcss.config.mjs      # PostCSS configuration
└── README.md                    # Basic project readme
```

---

## Key Components

### 1. **AuthProvider** (`app/providers/AuthProvider.tsx`)

**Purpose**: Manages global authentication state and user context

**Key Features**:

- Provides user authentication context
- Manages current user state
- Lists available users in the system
- Handles login/logout operations
- Tracks loading state during auth operations

**Context Type**:

```typescript
type AuthContextValue = {
  user: User | null;
  users: Omit<User, "password">[];
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  loading: boolean;
};
```

**Usage**:

```typescript
const { user, loading, login, logout } = useAuth();
```

### 2. **TicketRegister** (`app/admin/components/TicketRegister.tsx`)

**Purpose**: Handles ticket creation and queue management UI

**Key Features**:

- Form to create new tickets
- Priority class selection (Diamond, Platinum, Gold, Silver, Bronze)
- Real-time queue display
- Seat availability tracking (160 seats max)
- Mock bulk ticket purchase (adds 20 tickets automatically)
- Prevents ticket creation after movie starts
- Shows available seats and queue size

**State Management**:

- `title`: Ticket title/customer name
- `description`: Ticket description
- `ticketClass`: Customer priority level
- `tickets`: Current queue array

### 3. **CenterManager** (`app/admin/components/CenterManager.tsx`)

**Purpose**: Manages cinema center and movie selection

**Key Features**:

- Dropdown/selection of cinema centers
- Movie list for selected center
- Movie details display
- Movie timer showing countdown to start or time remaining
- Movie selection affects ticket creation context

### 4. **MovieTimer** (`app/admin/components/MovieTimer.tsx`)

**Purpose**: Displays real-time movie status and timing

**Key Features**:

- Shows current movie status
- Displays time until movie starts or time remaining
- Updates in real-time
- Status indicators: ⏳ (not-started), ▶️ (playing), ⏹️ (ended)

### 5. **Priority Queue** (`lib/PriorityQueueImplementation.ts`)

**Purpose**: Core data structure for managing ticket reservations

**Features**:

- Five-tier priority system
- FIFO ordering within same priority
- Methods: `push()`, `pop()`, `peek()`, `toArray()`, `clear()`, `size()`,
  `isEmpty()`
- Automatic sorting on insertion

**Priority Levels**: | Class | Priority | Value | |-------|----------|-------| |
Diamond | Highest | 5 | | Platinum | High | 4 | | Gold | Medium | 3 | | Silver |
Low | 2 | | Bronze | Lowest | 1 |

### 6. **NavBar** (`app/components/NavBar.tsx`)

**Purpose**: Global navigation component

**Features**:

- Display current user information
- Login/Logout links
- Navigation to admin dashboard
- Responsive design

---

## Installation & Setup

### Prerequisites

- Node.js 18.x or higher
- npm 8.x or higher

### Step 1: Clone the Repository

```bash
cd /home/ali/Projects/cinema-ticket-system
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:

- Next.js 16.0.8
- React 19.2.1
- React DOM 19.2.1
- TypeScript 5.x
- Tailwind CSS 4.x and PostCSS
- ESLint 9.x
- jsPDF 3.0.4

### Step 3: Verify Installation

Check if all dependencies are installed:

```bash
npm list
```

---

## Running the Application

### Development Mode

Start the development server with hot-reload:

```bash
npm run dev
```

The application will be available at:

- **Local**: http://localhost:3000
- **Network**: http://YOUR_IP:3000

Press `q` to stop the server.

### Production Build

Build the project for production:

```bash
npm run build
```

Then start the production server:

```bash
npm start
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

---

## User Guide

### For First-Time Users

#### 1. **Home Page** (http://localhost:3000)

The home page displays:

- Application title and description
- Quick links to features
- Call-to-action buttons for login and admin access

#### 2. **Login** (http://localhost:3000/login)

**Available Test Credentials**:

| Email              | Password   | Role  |
| ------------------ | ---------- | ----- |
| admin@example.com  | admin      | admin |
| user@example.com   | user123    | user  |
| manager@cinema.com | manager456 | admin |
| staff@cinema.com   | staff789   | user  |

**How to Login**:

1. Enter your email address
2. Enter your password
3. Click "Login"
4. On success, you'll be redirected to the appropriate dashboard
5. On failure, an error message will be displayed

### For Admin Users

#### 3. **Admin Dashboard** (http://localhost:3000/admin)

**Access Requirements**: Must be logged in as an admin user

**Dashboard Features**:

##### Left Panel: Cinema Center Manager

- Select a cinema center from the dropdown
- View available movies for that center
- View movie details (name, start time, duration)
- See movie timer with real-time countdown
- Click to select a movie for ticket operations

##### Right Panel: Ticket Register

- **Ticket Details**:
  - Enter customer name/title
  - Add optional description
  - Select priority class (Diamond, Platinum, Gold, Silver, Bronze)
- **Ticket Operations**:
  - Click "Add Ticket" to create a single ticket
  - Click "Mock Purchase 20 Tickets" to add 20 random tickets
- **Queue Display**:
  - Shows current queue size and available seats (160 total)
  - Lists all tickets in priority order
  - Color-coded by priority class

**Constraints**:

- No tickets can be created after a movie has started
- Maximum 160 tickets (seats) per cinema
- Selected movie must be chosen before creating tickets

#### 4. **Add Movie** (http://localhost:3000/admin/add-movie)

**Fields**:

- Movie name
- Start date and time
- Duration (in minutes)
- Cinema center (optional)

#### 5. **Edit Movie** (http://localhost:3000/admin/edit-movie)

- Modify existing movie details
- Update timing or duration
- Change associated cinema center

---

## Architecture

### Application Flow Diagram

```
User Request
    ↓
Next.js Router
    ↓
├─→ Page Component (TSX)
│   ├─→ Server Components (RSC)
│   └─→ Client Components ("use client")
│       ├─→ State Management (useState)
│       ├─→ Context (useAuth, useContext)
│       └─→ Server Actions (async functions)
├─→ Server Actions (Backend Logic)
│   ├─→ Authentication (auth.ts)
│   ├─→ Data Processing (CSV parsing)
│   └─→ Business Logic
└─→ Response
    ├─→ HTML/JSON
    └─→ User Browser/Client
```

### Component Hierarchy

```
RootLayout
  └─ AuthProvider (Context)
     ├─ NavBar
     └─ Main Content
        ├─ HomePage
        ├─ LoginPage
        ├─ AdminPage
        │   ├─ CenterManager
        │   └─ TicketRegister
        │       └─ MovieTimer
        ├─ AddMoviePage
        └─ EditMoviePage
```

### State Management

**Global State** (via AuthProvider):

- Current user
- Available users list
- Loading state
- Authentication functions

**Page-Level State**:

- Selected cinema center
- Selected movie
- Priority queue instance
- Form inputs (title, description, class selection)

---

## Database & Data Management

### Data Storage

Currently, the system uses **CSV files** for data persistence:

#### 1. **users.csv** (`data/users.csv`)

Stores user credentials and roles

**Format**:

```csv
email,password,role
admin@example.com,admin,admin
user@example.com,user123,user
manager@cinema.com,manager456,admin
staff@cinema.com,staff789,user
```

**Columns**:

- `email`: User's email address (unique identifier)
- `password`: User's password (plain text - security warning!)
- `role`: User role (admin or user)

#### 2. **Memory Storage** (In-Application)

- **PriorityQueue**: Stores tickets in memory during session
- **AuthContext**: Caches current user and available users

### Data Processing

#### CSV Parsing (`lib/csv.ts`)

Custom CSV parser that:

- Handles quoted values
- Processes escaped characters
- Splits rows by newline
- Splits columns by comma
- Trims whitespace

#### User Management (`lib/auth.ts`)

**Key Functions**:

`loadUsersFromCSV()`:

- Reads users.csv file
- Caches result for performance
- Returns: `User[]`

`authenticateUser(email, password)`:

- Validates credentials
- Returns: `User | null`

`getAllUsers()`:

- Returns users without passwords
- Returns: `Omit<User, "password">[]`

---

## Authentication System

### Authentication Flow

```
User Enters Credentials
         ↓
LoginAction (Server Action)
         ↓
authenticateUser() [Check CSV]
         ↓
Match Found?
  ├─→ YES: Set Authentication Context → Redirect to Dashboard
  └─→ NO: Return Error Message
```

### Server Actions (`app/actions/auth.ts`)

**1. loginAction(email, password)**

- Input: User email and password
- Validates against users.csv
- Sets HTTP cookie for session
- Returns: `{success: boolean, user?: User}`

**2. logoutAction()**

- Clears authentication session
- Removes HTTP cookie
- Returns: `void`

**3. getCurrentUser()**

- Retrieves current authenticated user from cookies
- Returns: `User | null`

**4. getAvailableUsers()**

- Gets all users from CSV
- Removes password field
- Returns: `Omit<User, "password">[]`

### Security Considerations

⚠️ **Important**: The current implementation stores passwords in plain text in a
CSV file. This is **NOT PRODUCTION READY**. For production:

1. Use proper password hashing (bcrypt, argon2)
2. Store data in a secure database (PostgreSQL, MongoDB)
3. Implement JWT tokens
4. Use HTTPS only
5. Add rate limiting on login attempts

---

## Priority Queue Algorithm

### How It Works

The Priority Queue implements a **max-heap with FIFO tie-breaking** algorithm:

### Priority Hierarchy

```
CLASS_PRIORITY = {
  Diamond:   5,  // VIP customers
  Platinum:  4,  // Premium customers
  Gold:      3,  // Regular paid members
  Silver:    2,  // Basic members
  Bronze:    1   // Casual customers
}
```

### Insertion Algorithm

When a new ticket is added via `push(ticket)`:

1. Add ticket to array
2. Sort entire array by:
   - **Primary Key**: Priority score (descending, 5 → 1)
   - **Secondary Key**: Creation timestamp (ascending, FIFO)

**Time Complexity**:

- **Best/Average**: O(n log n) - sorting
- **Worst**: O(n log n) - sorting
- **Space**: O(n) - array storage

**Example Queue Order**:

```
1. Diamond Customer (Created 10:00 AM) - Priority 5
2. Diamond Customer (Created 10:05 AM) - Priority 5
3. Platinum Customer (Created 9:55 AM) - Priority 4
4. Gold Customer (Created 10:02 AM)    - Priority 3
5. Silver Customer (Created 10:00 AM)  - Priority 2
```

### Retrieval Operations

- `pop()`: Remove and return first ticket (O(1))
- `peek()`: View first ticket without removal (O(1))
- `toArray()`: Get full queue copy (O(n))

### Advantages

✅ **Fairness**: Within same priority, strict FIFO ✅ **Efficiency**: O(1)
retrieval ✅ **Scalability**: Handles many tickets ✅ **Simplicity**: Easy to
understand and maintain

### Limitations

⚠️ **In-Memory Only**: Queue lost on app restart ⚠️ **Single Server**: Doesn't
work with multiple instances ⚠️ **Linear Sorting**: O(n log n) could be
optimized to O(log n) with true heap

---

## API Routes & Actions

### Server Actions

Server Actions are Next.js server-side functions that can be called from client
components:

#### Authentication Actions (`app/actions/auth.ts`)

All functions marked as `"use server"`

**1. loginAction(email: string, password: string)**

```typescript
async function loginAction(
  email: string,
  password: string,
): Promise<{ success: boolean; user?: User }>;
```

**2. logoutAction()**

```typescript
async function logoutAction(): Promise<void>;
```

**3. getCurrentUser()**

```typescript
async function getCurrentUser(): Promise<User | null>;
```

**4. getAvailableUsers()**

```typescript
async function getAvailableUsers(): Promise<Omit<User, "password">[]>;
```

### Route Handlers

This application doesn't currently use API route handlers. All page-based
routing is handled through Next.js app router.

### Recommended API Additions

For production, consider adding:

- `GET /api/movies` - List all movies
- `POST /api/movies` - Create new movie
- `PUT /api/movies/:id` - Update movie
- `DELETE /api/movies/:id` - Delete movie
- `GET /api/tickets` - Get queue status
- `POST /api/tickets` - Create ticket
- `GET /api/centers` - List cinema centers
- `GET /api/users` - List users (admin only)

---

## Styling & UI

### Design System

**Colors** (CSS Variables):

- `--primary`: Primary action color
- `--secondary`: Secondary accent color
- `--background`: Background color
- `--foreground`: Text color

### Styling Approach

- **Tailwind CSS**: Utility-first CSS framework
- **Global Styles**: `app/globals.css`
- **Inline Styles**: Used in components for flexibility
- **Post-CSS**: Processes Tailwind directives

### Responsive Design

Components use CSS Grid with auto-fit:

```css
display: grid;
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
gap: 1.5rem;
```

**Breakpoints** (via Tailwind):

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Key UI Patterns

1. **Card Component**: Standard content container
2. **Button**: Primary and secondary actions
3. **Form Inputs**: Text fields, selects, etc.
4. **Grid Layouts**: Responsive multi-column layouts
5. **Status Indicators**: Using emojis and colors

---

## Deployment

### Vercel Deployment (Recommended)

Vercel is the platform from the Next.js creators, offering optimized deployment:

#### 1. Push to GitHub

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### 2. Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub account
3. Click "New Project"
4. Select the cinema-ticket-system repository
5. Configure project (all defaults work)
6. Click "Deploy"

#### 3. Environment Variables

Create `.env.local`:

```env
# Add any environment variables needed
```

For deployed version, set in Vercel dashboard:

- Settings > Environment Variables

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t cinema-ticket .
docker run -p 3000:3000 cinema-ticket
```

### Self-Hosted Deployment

#### On Linux Server

1. Install Node.js and npm
2. Clone repository
3. Install dependencies: `npm install`
4. Build: `npm run build`
5. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start npm --name cinema -- start
   pm2 save
   pm2 startup
   ```
6. Setup Nginx as reverse proxy
7. Configure SSL certificate (Let's Encrypt)

---

## Troubleshooting

### Common Issues

#### 1. **Port 3000 Already in Use**

**Problem**: `Error: listen EADDRINUSE :::3000`

**Solutions**:

```bash
# Find process using port 3000
lsof -i :3000

# Kill process (macOS/Linux)
kill -9 <PID>

# Or use different port
npm run dev -- -p 3001
```

#### 2. **Login Not Working**

**Problem**: Always shows login error

**Checklist**:

- ✅ Check users.csv exists and has data
- ✅ Verify email matches exactly (case-sensitive)
- ✅ Verify password matches exactly
- ✅ Check console for error messages
- ✅ Clear browser cookies and try again

**Solution**:

```bash
# Verify CSV content
cat data/users.csv

# Check file permissions
ls -la data/users.csv
```

#### 3. **Tickets Keep Disappearing**

**Problem**: Created tickets disappear after page refresh

**Reason**: Queue stored in memory only

**Solution**: Implement persistent storage (database)

#### 4. **Build Fails with TypeScript Errors**

**Problem**: `npm run build` fails

**Solution**:

```bash
# Check for type errors
npx tsc --noEmit

# Fix errors and rebuild
npm run build
```

#### 5. **Styling Not Applied**

**Problem**: Page looks unstyled

**Solutions**:

```bash
# Rebuild CSS
npm run build

# Clear .next cache
rm -rf .next

# Reinstall Tailwind
npm install -D tailwindcss
```

#### 6. **CSV Parsing Issues**

**Problem**: Users not loading or password not matching

**Checklist**:

- ✅ No extra spaces in CSV
- ✅ Proper quote escaping
- ✅ Correct line endings (LF, not CRLF)
- ✅ File encoding is UTF-8

### Debug Mode

Enable verbose logging:

1. Check browser console (F12)
2. Check terminal output for server errors
3. Look for errors in `.next/server` build output

---

## Development Tips

### Hot Reload

The development server automatically reloads on file changes. Changes to:

- Component files (.tsx, .ts): Instant reload via Fast Refresh
- CSS: Instant reload
- Server files: Full page reload needed

### Testing During Development

**Test Authentication**:

```typescript
// In browser console
localStorage.setItem(
  "user",
  JSON.stringify({ email: "admin@example.com", role: "admin" }),
);
location.reload();
```

**Test Priority Queue**:

```typescript
import PriorityQueue from "@/lib/PriorityQueueImplementation";

const queue = new PriorityQueue();
queue.push({
  id: "1",
  title: "Test",
  ticketClass: "Diamond",
  createdAt: new Date().toISOString(),
});
console.log(queue.peek());
```

### Code Organization Best Practices

1. **Components** in `app/components` or feature folders
2. **Utilities** in `lib/`
3. **Server Actions** in `app/actions/`
4. **Styles** in component-level CSS or globals.css
5. **Data** in appropriate folders with clear naming

---

## Future Enhancements

### Short Term

1. **Database Integration**
   - Migrate from CSV to PostgreSQL/MongoDB
   - Implement proper user authentication
   - Persistent ticket storage

2. **Enhanced UI**
   - Visual seat map display
   - Real-time queue updates (WebSockets)
   - Dark mode support
   - Mobile responsive improvements

3. **Features**
   - Ticket cancellation
   - Booking confirmation emails
   - Payment integration
   - Discount codes
   - Loyalty program

### Medium Term

1. **Scalability**
   - Redis caching for queue
   - Database connection pooling
   - Load balancing
   - CDN integration

2. **Analytics**
   - Queue metrics dashboard
   - Revenue reports
   - Occupancy tracking
   - Customer analytics

3. **Integrations**
   - Third-party payment gateways
   - Email notification system
   - SMS alerts
   - Calendar sync

### Long Term

1. **Enterprise Features**
   - Multi-language support (i18n)
   - Role-based permissions
   - Audit logging
   - White-label support
   - API marketplace

2. **AI/ML**
   - Demand prediction
   - Dynamic pricing
   - Recommendation engine
   - Chatbot support

---

## Support & Contribution

### Getting Help

1. Check this documentation first
2. Review the code comments
3. Check browser console for errors
4. Review terminal/server logs

### Contributing

To contribute improvements:

1. Create a feature branch
2. Make changes with clear commit messages
3. Test thoroughly
4. Submit pull request with description

### Code Style

- Use TypeScript for type safety
- Follow ESLint rules
- Use meaningful variable names
- Add comments for complex logic
- Keep components small and focused

---

## License

This project is created for learning and demonstration purposes.

---

## Version History

**v0.1.0** (December 2025)

- Initial release
- Basic authentication system
- Cinema center management
- Ticket registration with priority queue
- Movie timing and status tracking
- Seating plan PDF generation

---

## Contact & Acknowledgments

Developed as a cinema ticket management system with priority queue
implementation.

---

## Appendix

### A. Configuration Files Reference

#### package.json

Defines project metadata, dependencies, and npm scripts

#### tsconfig.json

TypeScript compilation settings and path aliases

#### next.config.ts

Next.js-specific configuration and optimizations

#### tailwind.config.js

Tailwind CSS theme customization

#### eslint.config.mjs

Code quality and style rules

### B. Environment Variables

Create `.env.local` for local development:

```env
# Database (when added)
DATABASE_URL=postgresql://user:pass@localhost/cinema

# API Keys (for future integrations)
NEXT_PUBLIC_API_KEY=your_api_key
```

### C. Useful Commands Reference

```bash
# Development
npm run dev                 # Start dev server
npm run lint              # Run linter
npm run build             # Build for production
npm start                 # Start production server

# Debugging
npm run dev -- -p 3001    # Use different port
node --inspect ...        # Debug mode

# Maintenance
npm update                # Update dependencies
npm audit fix            # Fix security issues
rm -rf node_modules      # Clean install
npm ci                   # Clean install from lock file
```

---

**Last Updated**: April 26, 2026 **Documentation Version**: 1.0
