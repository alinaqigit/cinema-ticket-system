# Cinema Ticket System - API & Architecture Reference

## Quick Reference Guide

### Authentication

**Login Endpoint** (Server Action)

```typescript
// app/actions/auth.ts
async function loginAction(
  email: string,
  password: string,
): Promise<{
  success: boolean;
  user?: { email: string; role?: string };
}>;
```

**Usage Example**:

```typescript
const result = await loginAction("admin@example.com", "admin");
if (result.success) {
  // Redirect to dashboard
}
```

---

## Component API Reference

### AuthProvider

**Location**: `app/providers/AuthProvider.tsx`

**Provided Context**:

```typescript
{
  user: User | null,                    // Current logged-in user
  users: Array<Omit<User, "password">>, // All system users
  login: (email: string, password: string) => Promise<boolean>,
  logout: () => Promise<void>,
  loading: boolean                       // Auth initialization state
}
```

**useAuth Hook**:

```typescript
const { user, login, logout, loading } = useAuth()

if (loading) return <div>Loading...</div>
if (!user) return <div>Please login</div>
```

---

### PriorityQueue

**Location**: `lib/PriorityQueueImplementation.ts`

**Class Methods**:

#### push(ticket: Ticket): void

Add ticket to queue and auto-sort

```typescript
const queue = new PriorityQueue();
queue.push({
  id: "1",
  title: "John Doe",
  ticketClass: "Diamond",
  createdAt: new Date().toISOString(),
  centerId: "center-1",
});
```

#### pop(): Ticket | undefined

Remove and return highest priority ticket

```typescript
const nextTicket = queue.pop();
if (nextTicket) {
  console.log("Serving:", nextTicket.title);
}
```

#### peek(): Ticket | undefined

View next ticket without removal

```typescript
const upcoming = queue.peek();
console.log("Next in queue:", upcoming?.title);
```

#### toArray(): Ticket[]

Get copy of entire queue

```typescript
const allTickets = queue.toArray();
console.log(`Queue size: ${allTickets.length}`);
```

#### size(): number

Number of tickets in queue

```typescript
if (queue.size() >= 160) {
  alert("Cinema full!");
}
```

#### clear(): void

Empty the queue

```typescript
queue.clear();
```

---

### Movie Utilities

**Location**: `lib/movieUtils.ts`

#### getMovieStatus(startTime: string, duration: number): MovieStatus

Returns current movie status

```typescript
import { getMovieStatus } from "@/lib/movieUtils";

const status = getMovieStatus("2025-01-15T19:00:00", 120);
// Returns: 'not-started' | 'playing' | 'ended'
```

#### isMoviePlaying(startTime: string, duration: number): boolean

Check if movie is currently playing

```typescript
if (isMoviePlaying(movie.startTime, movie.duration)) {
  showLiveIndicator();
}
```

#### hasMovieStarted(startTime: string, duration: number): boolean

Check if movie has started (playing or ended)

```typescript
if (hasMovieStarted(movie.startTime, movie.duration)) {
  disableTicketCreation();
}
```

---

### Data Models

#### User Type

```typescript
type User = {
  email: string;
  password: string;
  role?: string; // 'admin' or 'user'
};
```

#### Ticket Type

```typescript
type Ticket = {
  id: string; // Unique identifier
  title: string; // Customer name/ticket title
  description?: string; // Optional notes
  ticketClass: "Diamond" | "Platinum" | "Gold" | "Silver" | "Bronze";
  createdAt: string; // ISO timestamp
  centerId?: string; // Cinema center reference
};
```

#### Movie Type

```typescript
type Movie = {
  id: string; // Unique identifier
  name: string; // Movie title
  startTime: string; // ISO timestamp
  duration: number; // Minutes
};
```

#### TicketClass Priority Map

```typescript
const CLASS_PRIORITY: Record<TicketClass, number> = {
  Diamond: 5, // Highest
  Platinum: 4,
  Gold: 3,
  Silver: 2,
  Bronze: 1, // Lowest
};
```

---

## File-by-File Function Reference

### app/actions/auth.ts

```typescript
// Authenticate user and set session
async function loginAction(
  email: string,
  password: string,
): Promise<{ success: boolean; user?: User }>;

// Clear user session
async function logoutAction(): Promise<void>;

// Get current authenticated user
async function getCurrentUser(): Promise<User | null>;

// Get all users without passwords
async function getAvailableUsers(): Promise<Omit<User, "password">[]>;
```

### lib/auth.ts

```typescript
// Load users from CSV file (cached)
export function loadUsersFromCSV(): User[];

// Validate email and password
export function authenticateUser(email: string, password: string): User | null;

// Get all users without password field
export function getAllUsers(): Omit<User, "password">[];
```

### lib/csv.ts

```typescript
// Parse CSV text to array of objects
export default function parseCSV(csvText: string): Record<string, string>[];
```

---

## Component Prop Types

### TicketRegister

```typescript
type Props = {
  queue: PriorityQueue;
  centerId?: string;
  selectedCenterName?: string | null;
  selectedMovie?: Movie | null;
};
```

### CenterManager

```typescript
type Props = {
  onSelect: (centerId: string | null) => void;
  onMovieSelect: (movie: Movie) => void;
  queue: PriorityQueue;
};
```

### MovieTimer

```typescript
type Props = {
  movie: Movie;
};
```

---

## Request/Response Patterns

### Server Action Response Pattern

Most server actions follow this pattern:

```typescript
// Request
const result = await someAction(params)

// Response
{
  success: boolean
  data?: T
  error?: string
}
```

### Data Flow

```
Client Component
  ↓
User Interaction (click, submit, etc.)
  ↓
Server Action Call
  ↓
Process Data (CSV read, validation, etc.)
  ↓
Return Result
  ↓
Update Client State (useState, Context)
  ↓
Re-render Component
```

---

## Environment & Configuration

### Key Configuration Files

#### tsconfig.json - Path Aliases

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

**Usage**:

```typescript
// Instead of: import from '../../../lib/auth'
import { loadUsersFromCSV } from "@/lib/auth";
```

#### next.config.ts - Build Configuration

- No special configurations currently
- Can be extended for API routes, middleware, etc.

#### postcss.config.mjs - CSS Processing

- Configured for Tailwind CSS 4.x
- Automatically processes utility classes

---

## Error Handling Patterns

### Authentication Errors

```typescript
const { login } = useAuth();

try {
  const success = await login(email, password);
  if (!success) {
    // Show error message to user
    setError("Invalid email or password");
  }
} catch (err) {
  console.error("Login failed:", err);
  setError("An unexpected error occurred");
}
```

### Validation Errors

```typescript
const createTicket = () => {
  if (!title.trim()) {
    alert("Ticket title is required");
    return;
  }

  if (queue.size() >= 160) {
    alert("Cinema is full");
    return;
  }

  // Proceed...
};
```

---

## Performance Considerations

### Optimization Strategies

1. **Memoization**

   ```typescript
   const queue = useMemo(() => new PriorityQueue(), []);
   ```

2. **Context Caching**
   - AuthProvider caches user list on mount
   - CSV parsing results cached in memory

3. **Lazy Loading**
   - Components load on demand
   - Movies fetch when center selected

4. **CSS Optimization**
   - Tailwind purges unused styles in production
   - PostCSS minimizes output

### Scaling Limitations

⚠️ **Current Bottlenecks**:

1. **CSV Reading**: O(n) for every data load
2. **Priority Queue Sorting**: O(n log n) on insert
3. **In-Memory Only**: No persistence across sessions
4. **Single Thread**: No parallel processing

**Future Improvements**:

- Database with indexes
- Binary heap for O(log n) insertion
- Redis for caching
- Message queues for async operations

---

## Security Checklist

### Current Implementation (⚠️ NOT PRODUCTION READY)

❌ **Vulnerabilities**:

- Passwords stored in plain text
- No password hashing (bcrypt/argon2)
- No rate limiting on login
- No HTTPS enforcement
- No CSRF protection
- Users.csv in source code

✅ **Mitigations in Place**:

- Basic email validation
- Role-based access control
- No direct API exposure

### Recommended Security Improvements

1. **Password Security**

   ```typescript
   import bcrypt from "bcrypt";

   // Hash on user creation
   const hashed = await bcrypt.hash(password, 10);

   // Verify on login
   const valid = await bcrypt.compare(inputPassword, hashed);
   ```

2. **Session Management**
   - Use JWT tokens instead of plain storage
   - Set secure cookie flags
   - Add token expiration

3. **Database Security**
   - Use environment variables for credentials
   - Enable SSL/TLS for connections
   - Implement connection pooling

4. **Rate Limiting**

   ```typescript
   // Add rate limiting middleware
   import rateLimit from "express-rate-limit";
   ```

5. **Input Validation**
   ```typescript
   // Validate all inputs
   const schema = z.object({
     email: z.string().email(),
     password: z.string().min(8),
   });
   ```

---

## Testing Scenarios

### Manual Testing Checklist

- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] Logout functionality
- [ ] Access denied without login
- [ ] Admin-only pages behind role check
- [ ] Add single ticket
- [ ] Add 20 mock tickets
- [ ] Verify priority ordering
- [ ] Check seat limit (160 seats)
- [ ] Prevent ticket creation after movie starts
- [ ] Movie timer countdown
- [ ] Select different cinema centers
- [ ] Select different movies
- [ ] Responsive design on mobile

### Automated Testing (TODO)

```typescript
// Example Jest test
describe('PriorityQueue', () => {
  it('should order tickets by priority', () => {
    const queue = new PriorityQueue()
    queue.push({ id: '1', ticketClass: 'Silver', ... })
    queue.push({ id: '2', ticketClass: 'Diamond', ... })

    expect(queue.peek().ticketClass).toBe('Diamond')
  })
})
```

---

## Deployment Checklist

Before deploying to production:

- [ ] Update passwords in users.csv
- [ ] Set up proper database
- [ ] Enable HTTPS
- [ ] Configure environment variables
- [ ] Run security audit (`npm audit`)
- [ ] Optimize bundle size (`npm run build`)
- [ ] Set up monitoring and logging
- [ ] Configure backups
- [ ] Create deployment documentation
- [ ] Test on production-like environment
- [ ] Set up CI/CD pipeline
- [ ] Configure CDN if needed
- [ ] Set up SSL certificates

---

## Useful Debugging Commands

```bash
# Check Node version
node --version

# Run TypeScript type check
npx tsc --noEmit

# Check bundle size
npm run build && du -sh .next

# Analyze bundle (requires @next/bundle-analyzer)
# npm install -D @next/bundle-analyzer

# Format code
npx prettier --write .

# Run linter with fixes
npm run lint -- --fix
```

---

## Common Integration Points

### Adding a Database

```typescript
// Replace lib/auth.ts implementation
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return null;

  const valid = await bcrypt.compare(password, user.passwordHash);
  return valid ? user : null;
}
```

### Adding Email Notifications

```typescript
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL, pass: process.env.EMAIL_PASSWORD },
});

await transporter.sendMail({
  to: user.email,
  subject: "Ticket Confirmed",
  text: `Your ticket ${ticket.id} is confirmed`,
});
```

### Adding WebSockets for Real-time Updates

```typescript
import { io } from "socket.io";

const socket = io(process.env.NEXT_PUBLIC_API_URL);

socket.on("queue-updated", (newQueue) => {
  setTickets(newQueue);
});
```

---

## References & Resources

### Next.js Documentation

- https://nextjs.org/docs

### React Documentation

- https://react.dev

### TypeScript Handbook

- https://www.typescriptlang.org/docs

### Tailwind CSS

- https://tailwindcss.com/docs

### Data Structures & Algorithms

- Priority Queue: https://en.wikipedia.org/wiki/Priority_queue
- Sorting Algorithms: https://en.wikipedia.org/wiki/Sorting_algorithm

---

**Document Version**: 1.0 **Last Updated**: April 26, 2026
