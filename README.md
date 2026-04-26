# 🎬 Cinema Ticket System

A modern web application for managing movie ticket reservations with a
sophisticated **priority-based queueing system**. Built with Next.js 16, React
19, and TypeScript.

## ✨ Features

- **🔐 User Authentication** - Secure login with role-based access control
  (Admin/User)
- **🎫 Priority Queue System** - 5-tier priority classes (Diamond > Platinum >
  Gold > Silver > Bronze)
- **🏢 Multi-Center Management** - Support for multiple cinema centers
- **🎬 Movie Management** - Create, edit, and manage movie screenings with
  real-time status tracking
- **📊 Real-time Queue Updates** - Live seat availability tracking (160 seats
  per center)
- **📄 PDF Generation** - Generate seating plan documents via jsPDF
- **⏱️ Movie Timing System** - Automatic movie status (not-started, playing,
  ended)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm 8+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Test Credentials

| Email             | Password | Role  |
| ----------------- | -------- | ----- |
| admin@example.com | admin    | admin |
| user@example.com  | user123  | user  |

**Full documentation** → See [QUICK_START.md](QUICK_START.md)

## 🛠️ Tech Stack

**Frontend**

- Next.js 16.0.8 (React 19.2.1)
- TypeScript 5.x
- Tailwind CSS 4.x
- jsPDF 3.0.4

**Backend**

- Next.js Server Actions
- Node.js

**Data Storage**

- CSV files (users.csv)

## 📁 Project Structure

```
cinema-ticket-system/
├── app/                          # Main application
│   ├── admin/                   # Admin dashboard & components
│   ├── login/                   # Login page
│   ├── providers/               # Auth context provider
│   └── components/              # Global components
├── lib/                         # Utilities & core logic
│   ├── auth.ts                 # Authentication
│   ├── PriorityQueueImplementation.ts  # Queue algorithm
│   └── movieUtils.ts           # Movie timing utilities
├── data/
│   └── users.csv               # User credentials
└── public/                      # Static assets
```

## 🎯 Core Features Explained

### Priority Queue System

Implements a **max-heap with FIFO tie-breaking** algorithm:

- Customers automatically sorted by priority class
- Within same priority: First-in-first-out (FIFO) ordering
- O(n log n) insertion, O(1) retrieval

### Authentication

- Email/password login against `users.csv`
- Session-based authentication
- Role-based access control (admin/user pages)

### Movie Management

- Real-time status tracking
- Prevents ticket creation after movie starts
- Countdown timer for upcoming movies

### Admin Dashboard

- Cinema center selection
- Movie management
- Ticket creation with priority assignment
- Queue status visualization
- Mock bulk ticket purchase (20 tickets)

## 📚 Documentation

Comprehensive documentation is available:

| Document                                         | Purpose                                  |
| ------------------------------------------------ | ---------------------------------------- |
| [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) | Navigation guide for all docs            |
| [QUICK_START.md](QUICK_START.md)                 | Get started in 5 minutes                 |
| [DOCUMENTATION.md](DOCUMENTATION.md)             | Complete project reference (5000+ words) |
| [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)         | Code structure & how to add features     |
| [API_REFERENCE.md](API_REFERENCE.md)             | Technical API reference                  |
| [FAQ_TROUBLESHOOTING.md](FAQ_TROUBLESHOOTING.md) | Q&A and troubleshooting guide            |

**→ Start with [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) for navigation**

## 🎮 Usage Examples

### Login

```bash
# Go to http://localhost:3000/login
# Enter: admin@example.com / admin
# Access admin dashboard at http://localhost:3000/admin
```

### Create a Ticket

1. Login as admin
2. Select cinema center
3. Choose movie
4. Enter customer name and priority class
5. Click "Add Ticket"
6. Watch queue auto-sort by priority

### View Queue Status

- Real-time display of:
  - Current queue size
  - Available seats (out of 160)
  - All tickets sorted by priority
  - Color-coded by priority class

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🛣️ Routes

| Route               | Purpose         | Access     |
| ------------------- | --------------- | ---------- |
| `/`                 | Home page       | Public     |
| `/login`            | Login page      | Public     |
| `/admin`            | Admin dashboard | Admin only |
| `/admin/add-movie`  | Add movie form  | Admin only |
| `/admin/edit-movie` | Edit movie form | Admin only |

## ⚙️ Configuration

### Build System

- **Next.js**: `next.config.ts`
- **TypeScript**: `tsconfig.json` (with path aliases `@/*`)
- **Styling**: `postcss.config.mjs` + Tailwind CSS 4.x
- **Linting**: `eslint.config.mjs`

### Data Files

- **Users**: `data/users.csv` (email, password, role)

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub, then deploy via Vercel dashboard
```

See [DOCUMENTATION.md](DOCUMENTATION.md#vercel-deployment-recommended) for
details.

### Docker

```bash
docker build -t cinema-ticket .
docker run -p 3000:3000 cinema-ticket
```

### Self-Hosted

See [DOCUMENTATION.md](DOCUMENTATION.md#self-hosted-deployment) for setup
instructions.

## ⚠️ Current Limitations

This is a **learning/demo project**. For production:

- ❌ Passwords stored in plain text → Use bcrypt/argon2 hashing
- ❌ CSV-based storage → Use PostgreSQL/MongoDB
- ❌ In-memory queue → Add persistent database
- ❌ No HTTPS → Configure SSL/TLS
- ❌ No rate limiting → Add security middleware

See [Security Considerations](DOCUMENTATION.md#security-considerations) in full
docs.

## 🔐 Security Notes

⚠️ **Not production-ready**. Before deploying:

- [ ] Use proper password hashing
- [ ] Set up secure database
- [ ] Enable HTTPS/SSL
- [ ] Add rate limiting
- [ ] Implement CSRF protection
- [ ] Use environment variables for secrets

## 🐛 Troubleshooting

**Port 3000 already in use?**

```bash
npm run dev -- -p 3001
```

**Login not working?**

- Verify `data/users.csv` exists
- Check credentials match exactly (case-sensitive)
- Clear browser cookies and try again

**See [FAQ_TROUBLESHOOTING.md](FAQ_TROUBLESHOOTING.md)** for 50+ common
questions and solutions.

## 📖 Learning Guide

**New to the project?**

1. Read [QUICK_START.md](QUICK_START.md) (5 min)
2. Run `npm install && npm run dev` (3 min)
3. Test features at http://localhost:3000
4. Read [DOCUMENTATION.md](DOCUMENTATION.md) (30 min)

**Want to modify code?**

- Start with [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)
- Reference [API_REFERENCE.md](API_REFERENCE.md) for specifics

**Stuck on something?**

- Check [FAQ_TROUBLESHOOTING.md](FAQ_TROUBLESHOOTING.md)

## 🎓 Key Concepts

### Priority Queue Algorithm

```
Priority Levels:
Diamond   (5) → Platinum (4) → Gold (3) → Silver (2) → Bronze (1)

Within same priority: FIFO order
Example queue:
  1. Diamond Customer (10:00 AM)    ← Highest priority
  2. Diamond Customer (10:05 AM)
  3. Platinum Customer (9:55 AM)
  4. Gold Customer (10:02 AM)
  5. Silver Customer (10:00 AM)     ← Lowest priority
```

### Movie Status

```
Timeline: [Not Started] → [Playing] → [Ended]

Not Started: ⏳ Shows countdown
Playing:     ▶️ Movie in progress
Ended:       ⏹️ Movie finished (no new tickets)
```

## 📞 Support

**Documentation Issues?**

- Check [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) for navigation
- Search [FAQ_TROUBLESHOOTING.md](FAQ_TROUBLESHOOTING.md)

**Code Questions?**

- See [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)
- Reference [API_REFERENCE.md](API_REFERENCE.md)

**Feature Ideas?**

- See [Future Enhancements](DOCUMENTATION.md#future-enhancements) section

## 📄 License

This project is created for learning and demonstration purposes.

## 🙏 Acknowledgments

Built with modern web technologies:

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [jsPDF](https://github.com/parallax/jsPDF) - PDF generation

---

**Last Updated**: April 26, 2026  
**Version**: 0.1.0  
**Project Status**: Active Development

**→ [Full Documentation](DOCUMENTATION_INDEX.md)**
