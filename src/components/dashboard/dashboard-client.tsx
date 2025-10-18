'use client';

import { useActionState, useEffect, useState } from 'react';
import {
  generateContentAction,
  analyzeSeoAction,
  suggestImprovementsAction,
  type GenerateContentState,
  type AnalyzeSeoState,
  type SuggestImprovementsState,
} from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { GeneratorForm } from '@/components/dashboard/generator-form';
import { ContentDisplay } from '@/components/dashboard/content-display';
import { SeoReport } from '@/components/dashboard/seo-report';
import { type GenerateSeoContentOutput } from '@/ai/flows/generate-seo-content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';

const initialGenerateContentState: GenerateContentState = { message: '', data: null, success: false };
const initialAnalyzeSeoState: AnalyzeSeoState = { message: '', data: null, success: false };
const initialSuggestImprovementsState: SuggestImprovementsState = { message: '', data: null, success: false };

export function DashboardClient({ wpConfigured }: { wpConfigured: boolean }) {
  const [generateState, generateFormAction, isGenerating] = useActionState(generateContentAction, initialGenerateContentState);
  const [analyzeState, analyzeFormAction, isAnalyzing] = useActionState(analyzeSeoAction, initialAnalyzeSeoState);
  const [suggestState, suggestFormAction, isSuggesting] = useActionState(suggestImprovementsAction, initialSuggestImprovementsState);

  const { toast } = useToast();

  const [editableContent, setEditableContent] = useState<GenerateSeoContentOutput | null>(null);

  useEffect(() => {
    if (generateState.message && !generateState.success) {
      toast({ title: 'Error', description: generateState.message, variant: 'destructive' });
    }
    if (generateState.success && generateState.data) {
      setEditableContent(generateState.data);
      toast({ title: 'Success', description: 'Content generated successfully!' });
    }
  }, [generateState, toast]);

  useEffect(() => {
    if (analyzeState.message && !analyzeState.success) {
      toast({ title: 'Error', description: analyzeState.message, variant: 'destructive' });
    }
     if (analyzeState.success && analyzeState.data) {
      toast({ title: 'Success', description: 'SEO analysis complete!' });
    }
  }, [analyzeState, toast]);

  useEffect(() => {
    if (suggestState.message && !suggestState.success) {
      toast({ title: 'Error', description: suggestState.message, variant: 'destructive' });
    }
     if (suggestState.success && suggestState.data) {
      toast({ title: 'Success', description: 'Improvement suggestions generated!' });
    }
  }, [suggestState, toast]);

  const handleContentChange = (field: 'title' | 'content', value: string) => {
    if (editableContent) {
      setEditableContent(prev => (prev ? { ...prev, [field]: value } : null));
    }
  };

  const displayState = {
    ...generateState,
    data: editableContent
  };
    
  return (
    <div className="space-y-6">
      <form action={generateFormAction}>
        <GeneratorForm isPending={isGenerating} showTopic>
          <Button type="submit" disabled={isGenerating}>
            {isGenerating ? 'Generating...' : 'Generate Content'}
          </Button>
        </GeneratorForm>
      </form>

      {isGenerating && (
         <ContentDisplay
            formState={{...generateState, data: null}}
            onTitleChange={(value) => handleContentChange('title', value)}
            onContentChange={(value) => handleContentChange('content', value)}
            isLoading={isGenerating}
            wpConfigured={wpConfigured}
          />
      )}

      {!isGenerating && editableContent && (
        <ContentDisplay
            formState={displayState}
            onTitleChange={(value) => handleContentChange('title', value)}
            onContentChange={(value) => handleContentChange('content', value)}
            isLoading={false}
            wpConfigured={wpConfigured}
          />
      )}
      
      <div className="space-y-6">
        <form action={analyzeFormAction}>
          {editableContent && <input type="hidden" name="content" value={editableContent.content} />}
          {editableContent && <input type="hidden" name="keywords" value={editableContent.keywords || ''} />}
          <SeoReport seoAnalysis={analyzeState.data} isLoading={isAnalyzing} />
          {editableContent && !analyzeState.data && (
            <Button type="submit" disabled={isAnalyzing} className="mt-4">
              {isAnalyzing ? 'Analyzing...' : 'Analyze SEO'}
            </Button>
          )}
        </form>

        <form action={suggestFormAction}>
          {editableContent && <input type="hidden" name="content" value={editableContent.content} />}
          {editableContent && <input type="hidden" name="keywords" value={editableContent.keywords || ''} />}
          {!isSuggesting && suggestState.success && suggestState.data && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Lightbulb className="w-6 h-6" />
                  Improvement Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{suggestState.data.suggestions}</p>
              </CardContent>
            </Card>
          )}
          {editableContent && !suggestState.data && (
            <Button type="submit" disabled={isSuggesting} className="mt-4">
              {isSuggesting ? 'Getting Suggestions...' : 'Get Suggestions'}
            </Button>
          )}
        </form>
      </div>

    </div>
  );
}
