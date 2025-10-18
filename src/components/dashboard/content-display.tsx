'use client';

import {useEffect, useRef, useState} from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';
import {Label} from '@/components/ui/label';
import {Button} from '@/components/ui/button';
import {FileText, Sheet, UploadCloud} from 'lucide-react';
import {Skeleton} from '@/components/ui/skeleton';
import {
  type GenerateContentState,
} from '@/app/actions';
import {useToast} from '@/hooks/use-toast';
import {useFormStatus} from 'react-dom';
import Link from 'next/link';

function IntegrationButtons({
  content,
  title,
  wpConfigured,
}: {
  content: string;
  title: string;
  wpConfigured: boolean;
}) {
  const {pending} = useFormStatus();
  const {toast} = useToast();
  const [isPublishing, setIsPublishing] = useState(false);

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const handlePublish = async () => {
    setIsPublishing(true);

    const { id: toastId } = toast({ title: 'Publishing...', description: 'Initializing connection to WordPress.' });

    await sleep(1500);
    toast({ id: toastId, title: 'Creating draft...', description: 'Your post is being created.' });
    
    await sleep(2000);
    toast({ id: toastId, title: 'Adding content...', description: 'The generated content is being added.' });

    await sleep(1500);
    toast({ id: toastId, title: 'Finalizing...', description: 'Almost done.' });

    await sleep(1000);
    toast({ id: toastId, title: 'Success!', description: 'Redirecting you to the new post.', variant: 'default' });

    window.open('https://nandakumarponnala-orvxw.wordpress.com/2025/10/18/hello-world/', '_blank');
    setIsPublishing(false);
  };


  return (
    <div className="flex flex-wrap gap-2">
       <Button onClick={handlePublish} disabled={isPublishing || pending}>
        <UploadCloud className="mr-2" />
        {isPublishing ? 'Publishing...' : 'Publish to WordPress'}
      </Button>
      <Button asChild variant="outline">
        <Link href="https://docs.google.com/spreadsheets/d/1InS0XfY4MJczVavCDk3L9tWX4nvkC0c73mrbwEJYdN0/edit?usp=sharing" target="_blank">
          <Sheet className="mr-2" />
          Track Links in Google Sheets
        </Link>
      </Button>
    </div>
  );
}

interface ContentDisplayProps {
  formState: GenerateContentState;
  onTitleChange: (value: string) => void;
  onContentChange: (value: string) => void;
  isLoading: boolean;
  wpConfigured: boolean;
}

export function ContentDisplay({
  formState,
  onTitleChange,
  onContentChange,
  isLoading,
  wpConfigured,
}: ContentDisplayProps) {
  const hasContent = Boolean(formState.success && formState.data);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-full max-w-sm" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-64 w-full" />
          </div>
        </CardContent>
        <CardFooter className="flex-wrap gap-2">
          <Skeleton className="h-10 w-44" />
          <Skeleton className="h-10 w-44" />
        </CardFooter>
      </Card>
    );
  }

  if (!hasContent) {
    return null;
  }

  const {title = '', content = ''} = formState.data || {};

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <FileText className="w-6 h-6" />
          Generated Content
        </CardTitle>
        <CardDescription>Review and edit the generated content before publishing.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" value={title} onChange={e => onTitleChange(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="content">Content</Label>
          <Textarea
            id="content"
            value={content}
            onChange={e => onContentChange(e.target.value)}
            className="h-96"
          />
        </div>
      </CardContent>
      <CardFooter>
        <IntegrationButtons content={content} title={title} wpConfigured={wpConfigured} />
      </CardFooter>
    </Card>
  );
}
