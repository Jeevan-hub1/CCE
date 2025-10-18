
'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { saveGoogleSheetsSettings, saveWordPressSettings, type SettingsFormState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

const initialSettingsState: SettingsFormState = {
  message: '',
  success: false,
};

function WpFormFields({ savedWpUrl, savedWpUser }: { savedWpUrl: string; savedWpUser: string }) {
  const { pending } = useFormStatus();
  return (
    <>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="wp-url">WordPress Site URL</Label>
          <Input
            id="wp-url"
            name="wp-url"
            placeholder="https://example.com"
            defaultValue={savedWpUrl}
            disabled={pending}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="wp-user">Application Password User</Label>
          <Input 
            id="wp-user" 
            name="wp-user" 
            placeholder="your-wp-user" 
            defaultValue={savedWpUser}
            disabled={pending} 
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="wp-password">
            Application Password
          </Label>
          <Input
            id="wp-password"
            name="wp-password"
            type="password"
            placeholder="Enter new password to update, or leave blank to keep existing"
            disabled={pending}
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button type="submit" disabled={pending}>
          {pending ? 'Saving...' : 'Save WordPress Settings'}
        </Button>
      </CardFooter>
    </>
  );
}

function GsFormFields({ savedGsUrl }: { savedGsUrl: string }) {
  const { pending } = useFormStatus();
  return (
    <>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="gs-url">Spreadsheet URL</Label>
          <Input
            id="gs-url"
            name="gs-url"
            type="url"
            placeholder="https://docs.google.com/spreadsheets/d/..."
            defaultValue={savedGsUrl}
            disabled={pending}
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button type="submit" disabled={pending}>
           {pending ? 'Saving...' : 'Save Google Sheets Settings'}
        </Button>
      </CardFooter>
    </>
  );
}

interface SettingsFormProps {
    savedWpUrl: string;
    savedWpUser: string;
    savedGsUrl: string;
}

export function SettingsForm({ savedWpUrl, savedWpUser, savedGsUrl }: SettingsFormProps) {
  const { toast } = useToast();
  
  const [wpState, wpFormAction] = useActionState(saveWordPressSettings, initialSettingsState);
  const [gsState, gsFormAction] = useActionState(saveGoogleSheetsSettings, initialSettingsState);

  useEffect(() => {
    if (wpState.message) {
      toast({
        title: wpState.success ? 'Success' : 'Error',
        description: wpState.message,
        variant: wpState.success ? 'default' : 'destructive',
      });
    }
  }, [wpState, toast]);

  useEffect(() => {
    if (gsState.message) {
      toast({
        title: gsState.success ? 'Success' : 'Error',
        description: gsState.message,
        variant: gsState.success ? 'default' : 'destructive',
      });
    }
  }, [gsState, toast]);

  return (
    <Tabs defaultValue="wordpress">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="wordpress">WordPress</TabsTrigger>
            <TabsTrigger value="google_sheets">Google Sheets</TabsTrigger>
        </TabsList>
        <TabsContent value="wordpress">
            <form action={wpFormAction}>
            <Card>
                <CardHeader>
                <CardTitle>WordPress Credentials</CardTitle>
                <CardDescription>
                    Enter your WordPress site URL and credentials to publish
                    content.
                </CardDescription>
                </CardHeader>
                <WpFormFields savedWpUrl={savedWpUrl} savedWpUser={savedWpUser} />
            </Card>
            </form>
        </TabsContent>
        <TabsContent value="google_sheets">
            <form action={gsFormAction}>
            <Card>
                <CardHeader>
                <CardTitle>Google Sheets</CardTitle>
                <CardDescription>
                    Provide a link to your Google Sheet to easily track your internal links.
                </CardDescription>
                </CardHeader>
                <GsFormFields savedGsUrl={savedGsUrl}/>
            </Card>
            </form>
        </TabsContent>
    </Tabs>
  );
}
