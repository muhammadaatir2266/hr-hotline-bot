# Admin Login Guide

## 🔐 Accessing the Admin Dashboard

The admin dashboard is now password-protected for security.

---

## Quick Access

### Method 1: From Homepage
1. Go to homepage (`/`)
2. Click **"Admin Dashboard"** button in header
3. Enter password: `Test`
4. Click **"Login"**

### Method 2: Direct URL
1. Navigate to: `http://localhost:3000/admin-login`
2. Enter password: `Test`
3. Click **"Login"**

---

## Login Credentials

**Password**: `Test` (case-sensitive)

⚠️ **Note**: This is a demo password for Phase 1. Phase 2 will implement secure authentication with individual user accounts.

---

## Features

### Session Management
- ✅ Session lasts **24 hours**
- ✅ Auto-logout after expiration
- ✅ Manual logout available in sidebar

### Security
- ✅ All admin routes protected
- ✅ Automatic redirect to login if not authenticated
- ✅ Session stored securely in browser

---

## Using the Admin Dashboard

### After Login

1. **Dashboard** - View statistics and overview
2. **Documents** - Upload and manage HR documents
3. **FAQs** - Create and edit FAQs
4. **Tickets** - View escalated conversations
5. **Settings** - Customize branding and configuration

### Logout

Click the **"Logout"** button at the bottom of the sidebar to end your session.

---

## Troubleshooting

### "Incorrect password" Error
- Ensure you're typing: `Test` (capital T)
- Check for extra spaces
- Try copying and pasting: `Test`

### Redirected to Login Page
- Your session may have expired (24 hours)
- Simply log in again with password: `Test`

### Can't Access Admin Pages
- Make sure you've logged in first
- Check that you're using the correct password
- Try clearing browser cache and logging in again

---

## Demo Instructions

When demoing to clients:

1. **Show Login Screen**
   - Navigate to `/admin-login`
   - Show the clean, professional login interface

2. **Enter Password**
   - Type: `Test`
   - Click "Login"

3. **Tour Admin Dashboard**
   - Show all features
   - Demonstrate CRUD operations
   - Show branding customization

4. **Logout**
   - Click "Logout" in sidebar
   - Show redirect to login page

---

## For Developers

### Authentication Flow

```
User visits /admin
    ↓
AuthCheck component checks localStorage
    ↓
If authenticated (< 24 hours)
    → Show admin dashboard
    
If not authenticated
    → Redirect to /admin-login
    ↓
User enters password "Test"
    ↓
If correct
    → Set localStorage
    → Redirect to /admin
    
If incorrect
    → Show error message
```

### Code Locations

**Login Page**: `app/admin-login/page.tsx`
**Auth Check**: `components/admin/auth-check.tsx`
**Protected Layout**: `app/admin/layout.tsx`
**Logout Button**: `components/admin/sidebar.tsx`

### localStorage Keys

- `admin_authenticated`: "true" when logged in
- `admin_auth_time`: Timestamp of login

### Customization

To change the password (Phase 1):
```typescript
// app/admin-login/page.tsx
if (password === 'YourNewPassword') {
  // ... login logic
}
```

⚠️ **Phase 2**: Will replace with secure backend authentication.

---

## Phase 2 Improvements

The current authentication is for demo purposes. Phase 2 will add:

- ✅ Backend authentication API
- ✅ JWT token-based auth
- ✅ Password hashing (bcrypt)
- ✅ Multiple user accounts
- ✅ Role-based access control
- ✅ Password reset functionality
- ✅ Audit logging
- ✅ Session management
- ✅ Rate limiting
- ✅ Two-factor authentication (optional)

---

## Quick Reference

| Item | Value |
|------|-------|
| **Login URL** | `/admin-login` |
| **Password** | `Test` |
| **Session Duration** | 24 hours |
| **Logout Location** | Sidebar (bottom) |

---

## Support

If you encounter any issues:
1. Clear browser cache
2. Try incognito/private mode
3. Ensure JavaScript is enabled
4. Check browser console for errors

---

**You're all set!** 🎉

Access the admin dashboard securely with password: `Test`



