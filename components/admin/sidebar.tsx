'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Ticket, 
  Settings,
  Bot,
  Users
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockTenant } from '@/lib/mock-data';

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Documents', href: '/admin/documents', icon: FileText },
  { name: 'FAQs', href: '/admin/faqs', icon: MessageSquare },
  { name: 'Tickets', href: '/admin/tickets', icon: Ticket },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const tenant = mockTenant;

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-muted/40">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <Bot className="h-8 w-8" style={{ color: tenant.theme.primaryColor }} />
        <div>
          <div className="font-semibold text-sm">{tenant.name}</div>
          <div className="text-xs text-muted-foreground">HR Hotline Admin</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== '/admin' && pathname?.startsWith(item.href));
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* User info */}
      <div className="border-t p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
            LV
          </div>
          <div className="text-sm">
            <div className="font-medium">LVA Admin</div>
            <div className="text-xs text-muted-foreground">admin@lva.com</div>
          </div>
        </div>
        <button
          onClick={() => {
            localStorage.removeItem('current_user');
            localStorage.removeItem('auth_token');
            localStorage.removeItem('auth_time');
            window.location.href = '/login';
          }}
          className="w-full text-xs text-red-600 hover:text-red-700 hover:bg-red-50 rounded px-2 py-1 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

