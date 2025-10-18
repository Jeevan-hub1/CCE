
'use client';

import { useEffect } from 'react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { BookCopy, LogIn } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AuthForm } from '@/components/auth/auth-form';

export default function LoginPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // If user is loaded and exists, redirect to dashboard
    if (!isUserLoading && user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  // While checking for user, show a loading state
  if (isUserLoading) {
    return (
       <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <BookCopy className="w-12 h-12 animate-pulse" />
          <p className="text-lg font-semibold">Loading AutoSEO...</p>
        </div>
      </div>
    );
  }

  // If user is not logged in, show the login page
  return (
    <main className="flex items-center justify-center min-h-screen bg-background">
      <div className="flex flex-col items-center justify-center w-full max-w-md p-4">
        <h1 className="flex items-center gap-3 mb-6 text-4xl font-bold font-headline">
          <BookCopy className="w-10 h-10" />
          AutoSEO
        </h1>
        <Card className="w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline flex items-center justify-center gap-2">
                <LogIn className="w-6 h-6" />
                Access Your Account
            </CardTitle>
            <CardDescription>
              Sign in or create an account to manage your SEO content.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AuthForm />
          </CardContent>
        </Card>
         <p className="mt-4 text-xs text-center text-muted-foreground">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </main>
  );
}
