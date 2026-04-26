# Cinema Ticket System - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites

- Node.js 18+ installed
- npm 8+ installed

### Step 1: Setup (1 minute)

```bash
cd ~/Projects/cinema-ticket-system
npm install
```

### Step 2: Start Development Server (1 minute)

```bash
npm run dev
```

Output:

```
> next dev

  ▲ Next.js 16.0.8
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.5s
```

### Step 3: Open Browser (1 minute)

- Go to: http://localhost:3000
- You should see the Cinema Ticket System homepage

### Step 4: Login (1 minute)

Click "Login" and use one of these test accounts:

| Email             | Password |
| ----------------- | -------- |
| admin@example.com | admin    |

### Step 5: Try Admin Dashboard (1 minute)

- Click "Admin Dashboard"
- You should see the cinema management interface
- Try creating a ticket in the right panel

---

## 📁 Project Structure at a Glance

```
cinema-ticket-system/
├── app/                    # Main application code
│   ├── admin/             # Admin pages
│   ├── login/             # Login page
│   ├── components/        # Reusable components
│   └── actions/           # Server-side logic
├── lib/                   # Utilities & helpers
│   ├── auth.ts           # Authentication logic
│   ├── PriorityQueueImplementation.ts  # Queue system
│   └── movieUtils.ts     # Movie utilities
├── data/
│   └── users.csv         # User accounts
└── package.json          # Dependencies
```

---

## 🔑 Key Features

### 1. **Authentication**

- Login at `/login`
- Two test accounts (admin/user)
- Role-based access control

### 2. **Admin Dashboard** (For admins only)

- **Left side**: Cinema center + movie selector
- **Right side**: Ticket creation form
- Create tickets with priority classes (Diamond, Platinum, etc.)

### 3. **Priority Queue**

- Tickets sorted by priority automatically
- Higher priority = served first
- Same priority = FIFO order

### 4. **Movie Management**

- Add/edit movies
- Set start time and duration
- Real-time status display (not-started, playing, ended)

---

## 🛠️ Common Tasks

### Create a Test Ticket

1. Login as admin
2. Select a cinema center (if available)
3. Enter customer name in "Ticket Title"
4. Choose priority class (e.g., "Diamond")
5. Click "Add Ticket"
6. Ticket appears in queue sorted by priority

### View Queue Status

- Right panel shows: "Queue: 5/160 seats available"
- All tickets listed in priority order
- Color-coded by priority class

### Bulk Add Tickets

- Click "Mock Purchase 20 Tickets"
- Adds 20 random priority tickets
- Queue updates instantly

### Check Movie Status

- Movie timer shows:
  - ⏳ Not started (countdown)
  - ▶️ Playing (time elapsed)
  - ⏹️ Ended
- No tickets allowed after movie starts

---

## 📝 Useful Files to Know

### User Management

- **File**: `data/users.csv`
- **Purpose**: Stores login credentials
- **Format**: email, password, role
- **Note**: Edit here to add/change users

### Queue Logic

- **File**: `lib/PriorityQueueImplementation.ts`
- **Purpose**: Implements priority queue data structure
- **Methods**: push(), pop(), peek(), size()

### Movie Utilities

- **File**: `lib/movieUtils.ts`
- **Purpose**: Determines movie status based on timing
- **Functions**: getMovieStatus(), isMoviePlaying()

### Authentication

- **File**: `lib/auth.ts`
- **Purpose**: User validation and login logic
- **Functions**: authenticateUser(), loadUsersFromCSV()

---

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
# Find what's using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
npm run dev -- -p 3001
```

### Login Not Working

1. Check `data/users.csv` file exists
2. Verify email matches exactly (case-sensitive)
3. Check password is correct
4. Clear browser cookies and try again

### Page Won't Load

1. Check terminal for errors
2. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
3. Try incognito mode
4. Check http://localhost:3000 in browser

### Styling Looks Broken

```bash
# Rebuild CSS
npm run build

# Clear Next.js cache
rm -rf .next

# Restart dev server
npm run dev
```

---

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for code issues
npm run lint

# Fix linting issues
npm run lint -- --fix
```

---

## 🌐 Project Routes

| Route               | Purpose         | Who Can Access |
| ------------------- | --------------- | -------------- |
| `/`                 | Home page       | Everyone       |
| `/login`            | Login page      | Everyone       |
| `/admin`            | Admin dashboard | Admins only    |
| `/admin/add-movie`  | Add movie form  | Admins only    |
| `/admin/edit-movie` | Edit movie form | Admins only    |

---

## 💾 Data Storage

### Current Status

- ✅ Users stored in CSV
- ✅ Queue stored in memory (session only)
- ✅ Movies stored in memory

### Limitations

- ⚠️ Data resets on server restart
- ⚠️ No multi-user sync
- ⚠️ No persistent storage

### For Production

Consider adding:

- PostgreSQL/MongoDB database
- User session storage
- Real-time updates (WebSockets)

---

## 🔐 Security Notes

⚠️ **This is a demo application**

Current limitations:

- Passwords stored in plain text (CSV)
- No password hashing
- No HTTPS
- No rate limiting
- No CSRF protection

For production, add:

- Proper password hashing (bcrypt)
- Secure database
- HTTPS/SSL
- Rate limiting
- CSRF tokens
- Input validation

---

## 📚 Full Documentation

For detailed information, see:

- **[DOCUMENTATION.md](DOCUMENTATION.md)** - Complete project documentation
- **[API_REFERENCE.md](API_REFERENCE.md)** - API and component reference

---

## 🎯 Next Steps

1. **Explore the code**
   - Start with `app/page.tsx` (home page)
   - Check `app/admin/page.tsx` (main dashboard)
   - Read `lib/PriorityQueueImplementation.ts` (core logic)

2. **Try adding features**
   - Edit users in `data/users.csv`
   - Modify movie durations
   - Change priority classes
   - Customize UI styling

3. **Learn the components**
   - `TicketRegister.tsx` - Ticket form
   - `CenterManager.tsx` - Cinema selector
   - `MovieTimer.tsx` - Movie status display

4. **Understand the flow**
   - Login → Dashboard → Select Movie → Create Tickets
   - Queue automatically sorted by priority

---

## 💡 Pro Tips

### Add New Test User

1. Open `data/users.csv`
2. Add new line: `newemail@example.com,mypassword,admin`
3. Save file
4. Use new credentials to login

### Test Different Priority Classes

1. Create multiple tickets with different classes:
   - Add one "Diamond" ticket
   - Add one "Bronze" ticket
   - Add one "Platinum" ticket
2. Watch them auto-sort (Diamond first)

### Monitor Queue Size

- Look at "Queue: X/160" display
- Cinema has 160 seats
- Cannot add more than 160 tickets

### Check Movie Timer

- Timer updates in real-time
- Shows countdown if not started
- Shows elapsed time if playing
- Shows "Ended" after duration passes

---

## 🆘 Need Help?

1. **Check documentation files**
   - DOCUMENTATION.md (comprehensive guide)
   - API_REFERENCE.md (technical reference)

2. **Look at code comments**
   - Well-commented TypeScript files
   - JSDoc annotations where helpful

3. **Check browser console**
   - Press F12 to open DevTools
   - Check Console tab for errors

4. **Check server terminal**
   - Look at output from `npm run dev`
   - Error messages shown here

---

## 🎉 You're All Set!

You now have a working Cinema Ticket System with: ✅ User authentication ✅
Admin dashboard ✅ Priority queue system ✅ Movie management ✅ Ticket creation

Happy coding! 🚀

---

**Questions?** Check DOCUMENTATION.md for detailed information.
