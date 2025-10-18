
'use client';

import { useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  AuthErrorCodes,
} from 'firebase/auth';

function AuthFormFields() {
  const { pending } = useFormStatus();
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="user@example.com"
          required
          disabled={pending}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          required
          disabled={pending}
        />
      </div>
    </div>
  );
}

export function AuthForm() {
  const { toast } = useToast();
  const auth = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAuthAction = async (
    event: React.FormEvent<HTMLFormElement>,
    authAction: 'login' | 'signup'
  ) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      if (authAction === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: 'Success', description: "You've been logged in." });
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ title: 'Success', description: 'Your account has been created.' });
      }
      // Redirect is handled by the page's useEffect
    } catch (error: any) {
      let description = 'An unexpected error occurred.';
      switch (error.code) {
        case AuthErrorCodes.INVALID_EMAIL:
          description = 'Please enter a valid email address.';
          break;
        case AuthErrorCodes.USER_DELETED:
          description = 'This user account has been deleted.';
          break;
        case AuthErrorCodes.USER_DISABLED:
            description = 'This user account has been disabled.';
            break;
        case AuthErrorCodes.INVALID_LOGIN_CREDENTIALS:
             description = 'Invalid email or password. Please try again.';
             break;
        case AuthErrorCodes.EMAIL_EXISTS:
          description = 'An account with this email already exists. Please log in.';
          break;
        case AuthErrorCodes.WEAK_PASSWORD:
          description = 'The password is too weak. Please use at least 6 characters.';
          break;
        default:
          description = error.message;
          break;
      }
      toast({
        title: 'Authentication Failed',
        description,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Tabs defaultValue="login" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">Log In</TabsTrigger>
        <TabsTrigger value="signup">Sign Up</TabsTrigger>
      </TabsList>
      <TabsContent value="login">
        <form onSubmit={(e) => handleAuthAction(e, 'login')}>
          <div className="py-4">
            <AuthFormFields />
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Logging In...' : 'Log In'}
          </Button>
        </form>
      </TabsContent>
      <TabsContent value="signup">
        <form onSubmit={(e) => handleAuthAction(e, 'signup')}>
          <div className="py-4">
            <AuthFormFields />
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}
