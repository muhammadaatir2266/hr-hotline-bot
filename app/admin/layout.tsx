import { Sidebar } from '@/components/admin/sidebar';
import { AuthCheck } from '@/components/admin/auth-check';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthCheck>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="container mx-auto p-8">
            {children}
          </div>
        </main>
      </div>
    </AuthCheck>
  );
}

