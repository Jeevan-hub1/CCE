
'use client';

import { SidebarNav } from '@/components/sidebar-nav';
import { Header } from '@/components/header';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { BookCopy } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AddLinkDialog } from '@/components/links/add-link-dialog';


const linksData = [
  {
    sourceUrl: '/blog/new-ai-developments',
    targetUrl: '/blog/future-of-ai',
    anchorText: 'future of AI',
    status: 'Linked',
  },
  {
    sourceUrl: '/blog/new-ai-developments',
    targetUrl: '/blog/ai-ethics',
    anchorText: 'ethical implications',
    status: 'Pending',
  },
  {
    sourceUrl: '/blog/marketing-with-ai',
    targetUrl: '/blog/new-ai-developments',
    anchorText: 'recent AI developments',
    status: 'Linked',
  },
];

export default function LinksPage() {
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
        <Header title="Internal Links" />
        <main className="p-4 lg:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold tracking-tight font-headline">
              Link Tracking
            </h2>
            <AddLinkDialog />
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Manage and monitor your internal linking strategy.</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Source URL</TableHead>
                    <TableHead>Target URL</TableHead>
                    <TableHead>Anchor Text</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {linksData.map((link, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {link.sourceUrl}
                      </TableCell>
                      <TableCell>{link.targetUrl}</TableCell>
                      <TableCell>{link.anchorText}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            link.status === 'Linked' ? 'default' : 'secondary'
                          }
                        >
                          {link.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
