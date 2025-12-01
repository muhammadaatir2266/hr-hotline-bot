'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut, User } from 'lucide-react';
import { ChatWidget } from '@/components/chat/chat-widget';
import { authService, User as UserType } from '@/lib/auth-service';

export default function ChatPage() {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    
    if (!currentUser || !authService.isAuthenticated()) {
      router.push('/login');
      return;
    }

    if (currentUser.status !== 'approved') {
      router.push('/login');
      return;
    }

    setUser(currentUser);
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">HR Hotline Bot</h1>
              <p className="text-sm text-muted-foreground">
                Welcome, {user.name}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4" />
                <span className="capitalize">{user.role}</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">
            How can I help you today?
          </h2>
          <p className="text-muted-foreground mb-6">
            Ask me anything about HR policies, benefits, time off, or any workplace questions.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
            <strong>Tip:</strong> Click the chat button below to start a conversation. I can answer questions, provide policy information, and escalate complex issues to HR.
          </div>
        </div>

        {/* Example Questions */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4 mb-8">
          <div className="border rounded-lg p-4 hover:border-blue-300 transition-colors">
            <h3 className="font-semibold mb-2">📅 Time Off</h3>
            <p className="text-sm text-muted-foreground">
              &quot;How many PTO days do I have?&quot;
            </p>
          </div>
          <div className="border rounded-lg p-4 hover:border-blue-300 transition-colors">
            <h3 className="font-semibold mb-2">💰 Benefits</h3>
            <p className="text-sm text-muted-foreground">
              &quot;How do I enroll in health insurance?&quot;
            </p>
          </div>
          <div className="border rounded-lg p-4 hover:border-blue-300 transition-colors">
            <h3 className="font-semibold mb-2">📋 Policies</h3>
            <p className="text-sm text-muted-foreground">
              &quot;What&apos;s the remote work policy?&quot;
            </p>
          </div>
          <div className="border rounded-lg p-4 hover:border-blue-300 transition-colors">
            <h3 className="font-semibold mb-2">💵 Payroll</h3>
            <p className="text-sm text-muted-foreground">
              &quot;When is the next payday?&quot;
            </p>
          </div>
        </div>
      </main>

      {/* Chat Widget - Always open for logged-in users */}
      <ChatWidget 
        initialOpen={true}
        tenantId="acme"
        userId={user.id}
        userEmail={user.email}
        userRole={user.role}
      />
    </div>
  );
}



