'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Wand2 } from 'lucide-react';
import { Label } from '@/components/ui/label';

interface GeneratorFormProps {
  isPending: boolean;
  showTopic?: boolean;
  children?: React.ReactNode;
}

export function GeneratorForm({
  isPending,
  showTopic = false,
  children
}: GeneratorFormProps) {
  return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Wand2 className="w-6 h-6" />
            Content Generator
          </CardTitle>
          <CardDescription>
            Enter a topic and keywords to generate an SEO-optimized article.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {showTopic && (
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <Input
                id="topic"
                name="topic"
                placeholder="e.g., 'The Future of Renewable Energy'"
                disabled={isPending}
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="keywords">Keywords</Label>
            <Input
              id="keywords"
              name="keywords"
              placeholder="e.g., 'solar power, wind energy, sustainability'"
              disabled={isPending}
            />
          </div>
        </CardContent>
        <CardFooter>
          {children}
        </CardFooter>
      </Card>
  );
}
