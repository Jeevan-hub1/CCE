
import { SidebarNav } from '@/components/sidebar-nav';
import { Header } from '@/components/header';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { BookCopy } from 'lucide-react';
import { SettingsForm } from '@/components/settings/settings-form';

export default function SettingsPage() {
  // Reading environment variables on the server
  const wpUrl = process.env.WORDPRESS_SITE_URL ?? '';
  const wpUser = process.env.WORDPRESS_APP_USER ?? '';
  const gsUrl = process.env.GOOGLE_SHEET_URL ?? '';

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
        <Header title="Settings" />
        <main className="p-4 lg:p-6">
           <SettingsForm
            savedWpUrl={wpUrl}
            savedWpUser={wpUser}
            savedGsUrl={gsUrl}
          />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
