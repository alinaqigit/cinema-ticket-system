# Cinema Ticket System - Developer's Guide

## Table of Contents

1. [Code Structure](#code-structure)
2. [Component Deep Dive](#component-deep-dive)
3. [Data Flow](#data-flow)
4. [Adding Features](#adding-features)
5. [Code Examples](#code-examples)
6. [Common Patterns](#common-patterns)
7. [Best Practices](#best-practices)

---

## Code Structure

### Directory Organization

```
app/
├── actions/
│   └── auth.ts                 # Server-side authentication
├── admin/
│   ├── page.tsx               # Main admin dashboard
│   ├── add-movie/
│   │   └── page.tsx          # Add movie form
│   ├── edit-movie/
│   │   └── page.tsx          # Edit movie form
│   └── components/
│       ├── CenterManager.tsx   # Cinema selector
│       ├── MovieTimer.tsx      # Movie countdown
│       └── TicketRegister.tsx  # Ticket creation
├── login/
│   └── page.tsx               # Login page
├── components/
│   └── NavBar.tsx             # Global navigation
├── providers/
│   └── AuthProvider.tsx       # Auth context provider
├── layout.tsx                 # Root layout
├── page.tsx                   # Home page
└── globals.css                # Global styles

lib/
├── auth.ts                    # Auth backend logic
├── csv.ts                     # CSV parser
├── movieUtils.ts              # Movie utilities
├── PriorityQueueImplementation.ts  # Queue DS
└── seatingPlanPdf.ts          # PDF generation
```

---

## Component Deep Dive

### 1. **AuthProvider.tsx** - Authentication Context

**Location**: `app/providers/AuthProvider.tsx`

**Size**: ~80-100 lines

**Responsibilities**:

- Provide authentication context to entire app
- Load current user on mount
- Handle login/logout operations
- Cache available users list

**Key Code**:

```typescript
"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  loginAction,
  logoutAction,
  getCurrentUser,
  getAvailableUsers,
} from "../actions/auth";

type User = { email: string; role?: string };

type AuthContextValue = {
  user: User | null;
  users: Omit<User, "password">[];
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  loading: boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<Omit<User, "password">[]>([]);
  const [loading, setLoading] = useState(true);

  // Load auth data on component mount
  useEffect(() => {
    Promise.all([getCurrentUser(), getAvailableUsers()])
      .then(([currentUser, availableUsers]) => {
        setUser(currentUser);
        setUsers(availableUsers);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const result = await loginAction(email, password);
    if (result.success && result.user) {
      setUser(result.user);
      return true;
    }
    return false;
  };

  const logout = async () => {
    await logoutAction();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, users, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
```

**How It Works**:

1. Component mounts
2. `useEffect` loads current user and available users via server actions
3. State updated with results
4. Context provider wraps children with auth data
5. `useAuth()` hook allows child components to access auth

**Usage in Child Component**:

```typescript
const { user, loading, login } = useAuth()

if (loading) return <Loading />
if (!user) return <LoginPrompt />
return <Dashboard />
```

---

### 2. **TicketRegister.tsx** - Ticket Management

**Location**: `app/admin/components/TicketRegister.tsx`

**Size**: ~200 lines

**Responsibilities**:

- Create individual and bulk tickets
- Display ticket form
- Show queue status
- List all tickets in priority order

**Key Sections**:

#### Form State

```typescript
const [title, setTitle] = useState(""); // Customer name
const [description, setDescription] = useState(""); // Notes
const [ticketClass, setTicketClass] = useState<TicketClass>("Silver");
const [tickets, setTickets] = useState<Ticket[]>([]);
```

#### Create Single Ticket

```typescript
const createTicket = () => {
  // Validation
  if (!title.trim()) return;
  if (movieHasStarted) {
    alert("Cannot create tickets - the movie has already started!");
    return;
  }
  if (queue.size() >= TOTAL_SEATS) {
    alert(`Cannot add more tickets! Cinema is full (${TOTAL_SEATS} seats).`);
    return;
  }

  // Create ticket object
  const ticket: Ticket = {
    id: `tk-${Date.now()}`,
    title: title.trim(),
    description: description.trim() || undefined,
    ticketClass,
    createdAt: new Date().toISOString(),
    centerId,
  };

  // Add to queue (auto-sorts)
  queue.push(ticket);
  setTickets(queue.toArray());

  // Reset form
  setTitle("");
  setDescription("");
  setTicketClass("Silver");
};
```

#### Mock Bulk Purchase

```typescript
const mockTicketBuying = () => {
  const availableSeats = TOTAL_SEATS - queue.size();
  if (availableSeats < 20) {
    alert(`Cannot add 20 tickets! Only ${availableSeats} seats available.`);
    return;
  }

  // Create 20 random tickets
  for (let i = 0; i < 20; i++) {
    const classes: TicketClass[] = [
      "Diamond",
      "Platinum",
      "Gold",
      "Silver",
      "Bronze",
    ];
    const randomClass = classes[Math.floor(Math.random() * classes.length)];

    queue.push({
      id: `tk-${Date.now()}-${i}`,
      title: `Customer ${i + 1}`,
      ticketClass: randomClass,
      createdAt: new Date().toISOString(),
      centerId,
    });
  }

  setTickets(queue.toArray());
};
```

---

### 3. **CenterManager.tsx** - Cinema Selection

**Location**: `app/admin/components/CenterManager.tsx`

**Responsibilities**:

- Select cinema center
- Choose movie for that center
- Display movie details
- Show movie timer

**Key Features**:

```typescript
interface Props {
  onSelect: (id: string | null) => void; // Center selected callback
  onMovieSelect: (movie: Movie) => void; // Movie selected callback
  queue: PriorityQueue; // Queue reference
}
```

---

### 4. **PriorityQueue** - Core Data Structure

**Location**: `lib/PriorityQueueImplementation.ts`

**Size**: ~100 lines

**Key Methods**:

#### push() - O(n log n)

```typescript
push(ticket: Ticket): void {
  this.items.push(ticket)
  this.items.sort((a, b) => {
    // First: sort by priority (high to low)
    const priorityDiff = CLASS_PRIORITY[b.ticketClass] - CLASS_PRIORITY[a.ticketClass]
    if (priorityDiff !== 0) return priorityDiff

    // Then: sort by creation time (FIFO for same priority)
    return a.createdAt.localeCompare(b.createdAt)
  })
}
```

#### pop() - O(1)

```typescript
pop(): Ticket | undefined {
  return this.items.shift()  // Remove and return first
}
```

#### peek() - O(1)

```typescript
peek(): Ticket | undefined {
  return this.items[0]  // View first without removing
}
```

#### toArray() - O(n)

```typescript
toArray(): Ticket[] {
  return [...this.items]  // Return copy
}
```

---

### 5. **MovieTimer.tsx** - Status Display

**Location**: `app/admin/components/MovieTimer.tsx`

**Responsibilities**:

- Show movie countdown
- Display current status
- Update in real-time
- Show color-coded indicators

**Status Logic**:

```typescript
function getMovieStatus(startTime: string, duration: number): MovieStatus {
  const now = new Date().getTime();
  const start = new Date(startTime).getTime();
  const end = start + duration * 60 * 1000;

  if (now < start) {
    return "not-started"; // ⏳ Countdown
  } else if (now >= start && now < end) {
    return "playing"; // ▶️ Live
  } else {
    return "ended"; // ⏹️ Finished
  }
}
```

---

## Data Flow

### Authentication Flow

```
1. User navigates to /login
   ↓
2. Enters email and password
   ↓
3. Clicks "Login" button
   ↓
4. loginAction() called (Server Action)
   ↓
5. authenticateUser() checks CSV
   ↓
6. Match found?
   YES → Set session cookie
   NO  → Return error
   ↓
7. AuthProvider updates user context
   ↓
8. Components re-render
   ↓
9. Redirect to next page (admin dashboard)
```

### Ticket Creation Flow

```
1. Admin selects cinema center
   ↓
2. Selects movie from dropdown
   ↓
3. Enters customer name (title)
   ↓
4. Selects priority class
   ↓
5. Clicks "Add Ticket"
   ↓
6. createTicket() validation:
   - Title not empty?
   - Movie not started?
   - Seats available?
   ↓
7. Create Ticket object
   ↓
8. queue.push(ticket)
   ↓
9. Auto-sort by priority + FIFO
   ↓
10. Update component state
   ↓
11. UI re-renders with updated queue
```

### Movie Status Update Flow

```
1. MovieTimer component mounts
   ↓
2. setInterval() called every 1000ms
   ↓
3. getMovieStatus() calculated
   ↓
4. If status changed:
   - Re-render display
   - Update timer text
   - Change color indicator
   ↓
5. User sees real-time updates
```

---

## Adding Features

### How to Add a New Priority Class

**Step 1**: Update priority map

```typescript
// lib/PriorityQueueImplementation.ts

const CLASS_PRIORITY: Record<TicketClass, number> = {
  Platinum: 5, // Add new
  Diamond: 4, // Renumber
  Gold: 3,
  Silver: 2,
  Bronze: 1,
};
```

**Step 2**: Update type definition

```typescript
export type TicketClass = "Platinum" | "Diamond" | "Gold" | "Silver" | "Bronze";
```

**Step 3**: Update UI component

```typescript
// app/admin/components/TicketRegister.tsx

const ticketClassOptions = ["Platinum", "Diamond", "Gold", "Silver", "Bronze"]

<select value={ticketClass} onChange={(e) => setTicketClass(e.target.value as TicketClass)}>
  {ticketClassOptions.map(cls => (
    <option key={cls} value={cls}>{cls}</option>
  ))}
</select>
```

**Step 4**: Update styling

```typescript
const priorityColors = {
  Platinum: "#e81416", // New color
  Diamond: "#fbbf24",
  Gold: "#f59e0b",
  Silver: "#d1d5db",
  Bronze: "#78716c",
};
```

---

### How to Add a New User Role

**Step 1**: Update user type

```typescript
// lib/auth.ts
export type User = {
  email: string;
  password: string;
  role?: "admin" | "user" | "manager"; // Add "manager"
};
```

**Step 2**: Add users to CSV

```csv
email,password,role
manager@cinema.com,manager456,manager
```

**Step 3**: Add role-based page access

```typescript
// app/manager/page.tsx
"use client"
import { useAuth } from "@/app/providers/AuthProvider"

export default function ManagerPage() {
  const { user } = useAuth()

  // Check if user is manager
  if (!user || !["manager", "admin"].includes(user.role || "")) {
    return <AccessDenied />
  }

  return <ManagerDashboard />
}
```

**Step 4**: Add link in NavBar

```typescript
{(user?.role === "admin" || user?.role === "manager") && (
  <a href="/manager">Manager</a>
)}
```

---

### How to Add Ticket Cancellation

**Step 1**: Add cancel method to queue

```typescript
// lib/PriorityQueueImplementation.ts
cancel(ticketId: string): Ticket | undefined {
  const index = this.items.findIndex(t => t.id === ticketId)
  if (index !== -1) {
    return this.items.splice(index, 1)[0]
  }
  return undefined
}
```

**Step 2**: Add cancel button in ticket list

```typescript
{tickets.map(ticket => (
  <div key={ticket.id}>
    <span>{ticket.title}</span>
    <button onClick={() => {
      queue.cancel(ticket.id)
      setTickets(queue.toArray())
    }}>
      Cancel
    </button>
  </div>
))}
```

---

## Code Examples

### Example 1: Using AuthContext

```typescript
"use client"  // Client component required
import { useAuth } from "@/app/providers/AuthProvider"

export default function MyComponent() {
  const { user, login, logout, loading } = useAuth()

  if (loading) return <div>Loading...</div>

  if (!user) {
    return (
      <form onSubmit={async (e) => {
        e.preventDefault()
        const success = await login("admin@example.com", "admin")
        if (success) {
          console.log("Logged in!")
        }
      }}>
        <button type="submit">Login</button>
      </form>
    )
  }

  return (
    <div>
      <p>Welcome, {user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

### Example 2: Using Priority Queue

```typescript
import PriorityQueue, { Ticket } from "@/lib/PriorityQueueImplementation";

// Create queue
const queue = new PriorityQueue();

// Add tickets
queue.push({
  id: "1",
  title: "John Doe",
  ticketClass: "Diamond",
  createdAt: new Date().toISOString(),
});

queue.push({
  id: "2",
  title: "Jane Smith",
  ticketClass: "Silver",
  createdAt: new Date().toISOString(),
});

// Check status
console.log(queue.size()); // 2
console.log(queue.peek()?.id); // "1" (Diamond first)

// Serve customer
const served = queue.pop();
console.log(served?.title); // "John Doe"

// Check remaining
console.log(queue.peek()?.title); // "Jane Smith"
```

### Example 3: Movie Status Display

```typescript
import {
  getMovieStatus,
  isMoviePlaying,
  hasMovieStarted,
} from "@/lib/movieUtils";

const movie = {
  name: "Avatar",
  startTime: "2025-01-15T19:00:00",
  duration: 192,
};

const status = getMovieStatus(movie.startTime, movie.duration);

switch (status) {
  case "not-started":
    console.log("Movie starts soon");
    break;
  case "playing":
    console.log("Movie is currently playing");
    break;
  case "ended":
    console.log("Movie has ended");
    break;
}

if (hasMovieStarted(movie.startTime, movie.duration)) {
  console.log("No more tickets allowed");
}
```

---

## Common Patterns

### Pattern 1: Protected Routes

```typescript
// app/admin/page.tsx
"use client"
import { useAuth } from "@/app/providers/AuthProvider"
import { redirect } from "next/navigation"

export default function AdminPage() {
  const { user, loading } = useAuth()

  if (loading) return <Loading />

  if (!user || user.role !== "admin") {
    return <AccessDenied />
  }

  return <Dashboard />
}
```

### Pattern 2: Form State Management

```typescript
"use client"
import { useState } from "react"

export default function TicketForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Silver"
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Process form
    console.log(formData)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Customer name"
      />
      <button type="submit">Submit</button>
    </form>
  )
}
```

### Pattern 3: Real-time Updates with useEffect

```typescript
"use client"
import { useState, useEffect } from "react"

export default function Timer({ startTime, duration }: Props) {
  const [remaining, setRemaining] = useState<string>("")

  useEffect(() => {
    // Update every second
    const interval = setInterval(() => {
      const now = new Date().getTime()
      const start = new Date(startTime).getTime()
      const end = start + duration * 60 * 1000
      const diff = end - now

      if (diff > 0) {
        const minutes = Math.floor(diff / 60000)
        const seconds = Math.floor((diff % 60000) / 1000)
        setRemaining(`${minutes}:${seconds.toString().padStart(2, '0')}`)
      } else {
        setRemaining("Movie ended")
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [startTime, duration])

  return <div>{remaining}</div>
}
```

---

## Best Practices

### 1. **Always Use TypeScript**

```typescript
// ✅ Good
const handleTicket = (ticket: Ticket): void => {
  queue.push(ticket);
};

// ❌ Avoid
const handleTicket = (ticket) => {
  queue.push(ticket);
};
```

### 2. **Separate Concerns**

```typescript
// ✅ Good - Separate business logic from UI
// lib/ticketService.ts
export function validateTicket(ticket: Ticket): boolean {
  return ticket.title.trim() !== "";
}

// Component uses it
if (validateTicket(newTicket)) {
  queue.push(newTicket);
}

// ❌ Avoid - Mix logic with UI
{
  newTicket.title.trim() !== "" && queue.push(newTicket);
}
```

### 3. **Use Comments for Complex Logic**

```typescript
// ✅ Good
// Sort by priority, then by creation time for FIFO
this.items.sort((a, b) => {
  const priorityDiff =
    CLASS_PRIORITY[b.ticketClass] - CLASS_PRIORITY[a.ticketClass];
  if (priorityDiff !== 0) return priorityDiff;
  return a.createdAt.localeCompare(b.createdAt);
});

// ❌ Avoid - Unexplained complex code
this.items.sort(
  (a, b) =>
    CLASS_PRIORITY[b.ticketClass] - CLASS_PRIORITY[a.ticketClass] ||
    a.createdAt.localeCompare(b.createdAt),
);
```

### 4. **Handle Loading States**

```typescript
// ✅ Good
if (loading) return <LoadingSpinner />
if (error) return <ErrorMessage error={error} />
return <Content data={data} />

// ❌ Avoid
return <Content data={data} />  // Crashes if data is undefined
```

### 5. **Validate User Input**

```typescript
// ✅ Good
const createTicket = () => {
  if (!title.trim()) {
    setError("Title is required")
    return
  }
  if (queue.size() >= 160) {
    setError("Cinema is full")
    return
  }
  // Create ticket
}

// ❌ Avoid
const createTicket = () => {
  queue.push({...})  // No validation
}
```

---

## Performance Tips

1. **Memoize expensive computations**

   ```typescript
   const queue = useMemo(() => new PriorityQueue(), []);
   ```

2. **Lazy load data**

   ```typescript
   useEffect(() => {
     // Load only when needed
     if (selectedCenterId) {
       loadMovies(selectedCenterId);
     }
   }, [selectedCenterId]);
   ```

3. **Optimize re-renders**

   ```typescript
   // Only update if necessary
   const [tickets, setTickets] = useState<Ticket[]>([]);

   // Don't create new array unnecessarily
   setTickets(queue.toArray()); // Only when queue changed
   ```

---

**Last Updated**: April 26, 2026
