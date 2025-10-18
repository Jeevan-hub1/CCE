'use client';

import { SidebarNav } from '@/components/sidebar-nav';
import { Header } from '@/components/header';
import { DashboardClient } from '@/components/dashboard/dashboard-client';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { BookCopy } from 'lucide-react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const wpConfigured = !!(
    process.env.WORDPRESS_SITE_URL &&
    process.env.WORDPRESS_APP_USER &&
    process.env.WORDPRESS_APP_PASSWORD
  );

  if (isUserLoading || !user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <BookCopy className="w-12 h-12 animate-pulse" />
          <p className="text-lg font-semibold">Loading AutoSEO...</p>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <div className="flex flex-col h-full">
          <div className="p-4">
            <h1 className="flex items-center gap-2 text-2xl font-semibold font-headline text-sidebar-foreground">
              <BookCopy className="w-6 h-6" />
              AutoSEO
            </h1>
          </div>
          <SidebarNav />
        </div>
      </Sidebar>
      <SidebarInset>
        <Header title="Dashboard" />
        <main className="p-4 lg:p-6">
          <DashboardClient wpConfigured={wpConfigured} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
