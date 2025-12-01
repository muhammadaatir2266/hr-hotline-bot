# HR Hotline Bot - MVP Frontend

An AI-powered HR chatbot that provides instant answers to employee questions, with smart escalation to human HR professionals.

## 🚀 Features

### Employee Chat Interface
- **Interactive Chat Widget**: Beautiful, responsive chat interface
- **Smart Responses**: AI-powered answers with policy citations
- **Confidence Scoring**: Transparency about answer reliability
- **Ticket Escalation**: One-click escalation to human HR support
- **Conversation History**: Full chat transcript maintained

### Admin Dashboard
- **Document Management**: Upload and manage HR policy documents
- **FAQ Management**: Create and edit frequently asked questions
- **Ticket Tracking**: View and manage escalated tickets
- **Branding Customization**: Customize colors, logo, and bot name
- **Settings**: Configure bot behavior and integrations

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Development

The application runs on `http://localhost:3000`

### Admin Access

The admin dashboard is password-protected:
- **URL**: `/admin-login`
- **Password**: `Test`
- **Session**: 24 hours

See [ADMIN_LOGIN_GUIDE.md](ADMIN_LOGIN_GUIDE.md) for details.

### Key Routes

- `/` - Landing page with chat widget
- `/admin-login` - Admin login (password: `Test`)
- `/admin` - Admin dashboard (password protected)
- `/admin/documents` - Document management
- `/admin/faqs` - FAQ management
- `/admin/tickets` - Ticket tracking
- `/admin/settings` - Settings and configuration

## 📁 Project Structure

```
hr-hotline-bot/
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin dashboard pages
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── admin/            # Admin-specific components
│   ├── chat/             # Chat widget components
│   └── ui/               # shadcn/ui components
├── lib/                   # Utilities and helpers
│   ├── api-client.ts     # API integration layer
│   ├── mock-data.ts      # Mock data for demo
│   └── utils.ts          # Utility functions
└── types/                 # TypeScript type definitions
    └── index.ts          # Core types
```

## 🔌 Phase 2 Integration

This frontend is ready for Phase 2 backend integration:

### API Client Layer
The `lib/api-client.ts` file provides a clean interface for all backend calls:

- `sendMessage()` - Chat endpoint
- `getDocuments()` / `uploadDocument()` - Document management
- `getFAQs()` / `createFAQ()` / `updateFAQ()` - FAQ management
- `getTickets()` / `createTicket()` - Ticket management

### Environment Variables
Create a `.env.local` file for Phase 2:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

### Backend Requirements
The frontend expects these API endpoints:

- `POST /api/v1/chat` - Chat messages
- `GET /api/v1/docs` - List documents
- `POST /api/v1/docs/upload` - Upload document
- `GET /api/v1/faqs` - List FAQs
- `POST /api/v1/faqs` - Create FAQ
- `GET /api/v1/tickets` - List tickets
- `POST /api/v1/tickets` - Create ticket

## 🎨 Customization

### Branding
Update tenant configuration in `lib/mock-data.ts`:

```typescript
export const mockTenant: Tenant = {
  id: 'acme',
  name: 'Your Company',
  theme: {
    primaryColor: '#2563eb',
    secondaryColor: '#7c3aed',
    botName: 'Your HR Assistant',
    botAvatar: '🤖',
  },
};
```

### Mock Data
All mock data is centralized in `lib/mock-data.ts` for easy customization during demos.

## 📝 Type Definitions

Core types are defined in `types/index.ts`:

- `Tenant` - Organization configuration
- `User` - User information
- `Message` - Chat messages
- `Document` - KB documents
- `FAQ` - Frequently asked questions
- `Ticket` - Escalated tickets

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Docker
```bash
docker build -t hr-hotline-bot .
docker run -p 3000:3000 hr-hotline-bot
```

## 📄 License

Proprietary - Built for LVA

## 👥 Support

For questions or issues, contact the development team.

---

**Phase 1 Complete** ✅ - Ready for Phase 2 backend integration
