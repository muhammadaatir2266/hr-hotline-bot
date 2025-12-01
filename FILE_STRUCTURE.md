# File Structure - HR Hotline Bot

Complete overview of the project structure and what each file does.

```
hr-hotline-bot/
│
├── 📄 Documentation Files
│   ├── README.md                    # Main project documentation
│   ├── QUICKSTART.md               # 5-minute getting started guide
│   ├── DEPLOYMENT.md               # Deployment instructions
│   ├── PHASE1_HANDOVER.md          # Complete handover documentation
│   ├── API_SPEC.md                 # Backend API specification
│   ├── PROJECT_SUMMARY.md          # Project summary and deliverables
│   └── FILE_STRUCTURE.md           # This file
│
├── 🎨 Application Code
│   ├── app/                        # Next.js App Router pages
│   │   ├── layout.tsx             # Root layout (metadata, fonts)
│   │   ├── page.tsx               # Landing page with chat widget
│   │   ├── globals.css            # Global styles and CSS variables
│   │   ├── favicon.ico            # Site favicon
│   │   │
│   │   └── admin/                 # Admin dashboard
│   │       ├── layout.tsx         # Admin layout with sidebar
│   │       ├── page.tsx           # Dashboard home (statistics)
│   │       ├── documents/
│   │       │   └── page.tsx       # Document management
│   │       ├── faqs/
│   │       │   └── page.tsx       # FAQ management
│   │       ├── tickets/
│   │       │   └── page.tsx       # Ticket tracking
│   │       └── settings/
│   │           └── page.tsx       # Settings & branding
│   │
│   ├── components/                 # React components
│   │   ├── chat/
│   │   │   └── chat-widget.tsx    # Main chat interface component
│   │   │
│   │   ├── admin/
│   │   │   ├── sidebar.tsx        # Admin navigation sidebar
│   │   │   └── page-header.tsx    # Reusable page header
│   │   │
│   │   └── ui/                    # shadcn/ui components
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── scroll-area.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       └── textarea.tsx
│   │
│   ├── lib/                       # Utilities and helpers
│   │   ├── api-client.ts         # API integration layer (mock + real)
│   │   ├── mock-data.ts          # Demo data for Phase 1
│   │   └── utils.ts              # Utility functions (cn, etc.)
│   │
│   └── types/                     # TypeScript definitions
│       └── index.ts              # All type definitions
│
├── ⚙️ Configuration Files
│   ├── package.json              # Dependencies and scripts
│   ├── package-lock.json         # Locked dependency versions
│   ├── tsconfig.json             # TypeScript configuration
│   ├── next.config.ts            # Next.js configuration
│   ├── tailwind.config.ts        # Tailwind CSS configuration
│   ├── postcss.config.mjs        # PostCSS configuration
│   ├── eslint.config.mjs         # ESLint configuration
│   ├── components.json           # shadcn/ui configuration
│   └── next-env.d.ts             # Next.js TypeScript declarations
│
├── 🐳 Docker Files
│   ├── Dockerfile                # Docker build configuration
│   └── .dockerignore             # Docker ignore rules
│
├── 📁 Static Assets
│   └── public/                   # Static files (images, icons)
│       ├── next.svg
│       ├── vercel.svg
│       ├── file.svg
│       ├── globe.svg
│       └── window.svg
│
└── 📦 Dependencies
    └── node_modules/             # Installed npm packages (gitignored)
```

---

## 📄 Key Files Explained

### Documentation

| File | Purpose |
|------|---------|
| `README.md` | Main documentation with setup, features, and overview |
| `QUICKSTART.md` | Get started in 5 minutes |
| `DEPLOYMENT.md` | Deployment guides for Vercel, Docker, AWS, etc. |
| `PHASE1_HANDOVER.md` | Complete handover documentation for Phase 2 |
| `API_SPEC.md` | Backend API specification and contracts |
| `PROJECT_SUMMARY.md` | Project summary and deliverables |

### Application Pages

| File | Route | Purpose |
|------|-------|---------|
| `app/page.tsx` | `/` | Landing page with hero and chat widget |
| `app/admin/page.tsx` | `/admin` | Dashboard with statistics |
| `app/admin/documents/page.tsx` | `/admin/documents` | Document management |
| `app/admin/faqs/page.tsx` | `/admin/faqs` | FAQ CRUD interface |
| `app/admin/tickets/page.tsx` | `/admin/tickets` | Ticket tracking |
| `app/admin/settings/page.tsx` | `/admin/settings` | Settings and branding |

### Core Components

| File | Purpose |
|------|---------|
| `components/chat/chat-widget.tsx` | Main chat interface with AI responses |
| `components/admin/sidebar.tsx` | Admin navigation sidebar |
| `components/admin/page-header.tsx` | Reusable page header component |
| `components/ui/*` | shadcn/ui component library |

### Business Logic

| File | Purpose |
|------|---------|
| `lib/api-client.ts` | API integration layer (currently mock, ready for Phase 2) |
| `lib/mock-data.ts` | Demo data (tenant, documents, FAQs, tickets) |
| `lib/utils.ts` | Utility functions (className merging, etc.) |
| `types/index.ts` | TypeScript type definitions for all entities |

### Configuration

| File | Purpose |
|------|---------|
| `package.json` | Project dependencies and npm scripts |
| `tsconfig.json` | TypeScript compiler options |
| `next.config.ts` | Next.js configuration (standalone output) |
| `tailwind.config.ts` | Tailwind CSS theme and plugins |
| `components.json` | shadcn/ui component configuration |

---

## 🎯 Important Files for Phase 2

When integrating the backend, focus on these files:

1. **`lib/api-client.ts`**
   - Replace mock implementations with real API calls
   - Add authentication headers
   - Handle errors properly

2. **`types/index.ts`**
   - Ensure backend response types match these definitions
   - Add new types as needed

3. **`.env.local`** (create this)
   - Add `NEXT_PUBLIC_API_URL`
   - Add other environment variables

4. **`app/admin/*/page.tsx`**
   - May need to add loading states
   - Add error handling
   - Add pagination if needed

---

## 📊 File Statistics

- **Total Files**: ~50 (excluding node_modules)
- **TypeScript Files**: 30+
- **Documentation**: 7 files
- **Components**: 20+
- **Pages**: 7
- **Lines of Code**: ~3,500+

---

## 🔍 Finding Things Quickly

### Need to change...

**Branding/Colors?**
→ `lib/mock-data.ts` (mockTenant)

**Chat behavior?**
→ `components/chat/chat-widget.tsx`

**Admin pages?**
→ `app/admin/*/page.tsx`

**API calls?**
→ `lib/api-client.ts`

**Type definitions?**
→ `types/index.ts`

**Styling?**
→ `app/globals.css` or inline Tailwind classes

**UI components?**
→ `components/ui/*`

---

## 🚀 Quick Commands

```bash
# Find a file
find . -name "chat-widget.tsx"

# Search for text
grep -r "mockTenant" .

# Count lines of code
find . -name "*.tsx" -o -name "*.ts" | xargs wc -l

# List all pages
ls -R app/*/page.tsx

# View project tree
tree -I node_modules
```

---

## 📝 Naming Conventions

- **Pages**: `page.tsx` (Next.js convention)
- **Layouts**: `layout.tsx` (Next.js convention)
- **Components**: `kebab-case.tsx` (e.g., `chat-widget.tsx`)
- **Types**: `PascalCase` (e.g., `ChatRequest`)
- **Functions**: `camelCase` (e.g., `sendMessage`)
- **Constants**: `UPPER_CASE` (e.g., `API_BASE_URL`)

---

## 🎨 Component Hierarchy

```
App
├── Landing Page (/)
│   ├── Header
│   ├── Hero Section
│   ├── Features Section
│   ├── Demo Section
│   ├── Footer
│   └── ChatWidget
│
└── Admin Dashboard (/admin)
    ├── Sidebar
    │   ├── Logo
    │   ├── Navigation Links
    │   └── User Info
    │
    └── Main Content
        ├── Dashboard
        │   ├── Stats Cards
        │   ├── Recent Documents
        │   └── Recent Tickets
        │
        ├── Documents
        │   ├── Upload Dialog
        │   └── Documents Table
        │
        ├── FAQs
        │   ├── Create/Edit Dialog
        │   └── FAQ Cards
        │
        ├── Tickets
        │   ├── Tickets Table
        │   └── Ticket Detail Dialog
        │
        └── Settings
            ├── Branding Tab
            ├── Bot Config Tab
            └── Integrations Tab
```

---

## 🔗 Dependencies Overview

### Core
- `next` - Framework
- `react` - UI library
- `typescript` - Type safety

### Styling
- `tailwindcss` - Utility-first CSS
- `tailwind-merge` - Merge Tailwind classes
- `clsx` - Conditional classes

### UI Components
- `@radix-ui/*` - Headless UI primitives (via shadcn)
- `lucide-react` - Icons

### Dev Tools
- `eslint` - Linting
- `@types/*` - TypeScript definitions

---

## 📦 Build Artifacts

After running `npm run build`:

```
.next/
├── cache/              # Build cache
├── server/            # Server components
├── static/            # Static assets
└── standalone/        # Standalone build (for Docker)
```

---

**Need help finding something?** Use the search function in your editor or refer to the documentation files!

