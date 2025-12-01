# Quick Start Guide - HR Hotline Bot

Get the HR Hotline Bot running in 5 minutes! 🚀

## Prerequisites

- Node.js 20+ installed
- npm or yarn package manager

## Installation

```bash
# Navigate to project directory
cd hr-hotline-bot

# Install dependencies
npm install
```

## Run Development Server

```bash
npm run dev
```

Open your browser to: **http://localhost:3000**

## What You'll See

### 1. Landing Page (/)
- Hero section with product description
- Feature highlights
- **Chat button in bottom-right corner** - Click to test!

### 2. Try the Chat Widget
Click the **"Try Demo Chat"** button or the floating chat button and ask:
- "How many PTO days do I get?"
- "When is the next company holiday?"
- "How do I update my benefits?"

Watch for:
- ✅ AI responses with citations
- ✅ Confidence scores
- ✅ "Talk to HR" escalation button

### 3. Admin Dashboard (/admin-login)
Click "Admin Dashboard" button or navigate to `/admin-login`

**Login with password**: `Test`

**Pages to explore:**
- **Dashboard** - Statistics and overview
- **Documents** - Upload and manage KB documents
- **FAQs** - Create and edit FAQs
- **Tickets** - View escalated conversations
- **Settings** - Customize branding and colors

## Demo Data

The app comes pre-loaded with mock data:

- **Company**: ACME Corporation
- **Documents**: 4 HR policy documents
- **FAQs**: 3 common questions
- **Tickets**: 3 sample escalations

## Customize Branding

### Option 1: Via UI
1. Go to `/admin/settings`
2. Click "Branding" tab
3. Change colors, bot name, avatar
4. Click "Save Changes"

### Option 2: Via Code
Edit `lib/mock-data.ts`:

```typescript
export const mockTenant: Tenant = {
  id: 'your-company',
  name: 'Your Company Name',
  theme: {
    primaryColor: '#2563eb',    // Change this
    secondaryColor: '#7c3aed',  // And this
    botName: 'Your Bot Name',
    botAvatar: '🤖',
  },
};
```

## Build for Production

```bash
# Create optimized build
npm run build

# Start production server
npm start
```

## Common Commands

```bash
npm run dev          # Development server
npm run build        # Production build
npm start            # Production server
npm run lint         # Run linter
```

## Project Structure (Quick Reference)

```
hr-hotline-bot/
├── app/              # Pages (Next.js App Router)
│   ├── page.tsx     # Landing page
│   └── admin/       # Admin dashboard pages
├── components/       # React components
│   ├── chat/        # Chat widget
│   └── admin/       # Admin components
├── lib/             # Utilities
│   ├── api-client.ts    # API calls (mock data)
│   └── mock-data.ts     # Demo data
└── types/           # TypeScript types
```

## Troubleshooting

### Port 3000 already in use?
```bash
# Kill the process
npx kill-port 3000

# Or use a different port
PORT=3001 npm run dev
```

### Build errors?
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### Changes not showing?
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear browser cache
- Restart dev server

## Next Steps

1. ✅ **Demo the app** - Show it to your team/client
2. ✅ **Customize branding** - Make it yours
3. ✅ **Review documentation** - See `README.md` and `PHASE1_HANDOVER.md`
4. ✅ **Plan Phase 2** - Backend integration

## Need Help?

- 📖 Full docs: `README.md`
- 🚀 Deployment: `DEPLOYMENT.md`
- 📋 Handover: `PHASE1_HANDOVER.md`

---

**You're all set!** 🎉

The app is running with mock data and ready for demos. When Phase 2 backend is ready, just update the API client in `lib/api-client.ts`.

