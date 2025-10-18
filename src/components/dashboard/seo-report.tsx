
'use client';

import { type AnalyzeSeoEffectivenessOutput } from '@/ai/flows/analyze-seo-effectiveness';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Gauge, Sparkles } from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
} from 'recharts';

const chartConfig = {
  score: {
    label: 'SEO Score',
    color: 'hsl(var(--accent))',
  },
} satisfies ChartConfig;

interface SeoReportProps {
  seoAnalysis: AnalyzeSeoEffectivenessOutput | null;
  isLoading?: boolean;
}

export function SeoReport({ seoAnalysis, isLoading = false }: SeoReportProps) {
  
  if (isLoading) {
    return (
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-4 w-full max-w-xs" />
          </CardHeader>
          <CardContent>
            <Skeleton className="aspect-square w-full" />
          </CardContent>
        </Card>
    );
  }

  if (!seoAnalysis) {
    return (
      <Card className="flex flex-col items-center justify-center text-center p-8 h-full border-dashed">
        <div className="bg-primary/10 p-4 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-primary"/>
        </div>
        <CardTitle className="font-headline mb-2">SEO Analysis</CardTitle>
        <CardDescription>
          Your content analysis and improvement suggestions will appear here once content is generated.
        </CardDescription>
      </Card>
    );
  }
  
  return (
    <>
      {seoAnalysis && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Gauge className="w-6 h-6" />
              SEO Score
            </CardTitle>
            <CardDescription>
              Score: {seoAnalysis.seoScore}/100 | Keyword Density: {seoAnalysis.keywordDensity}%
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square h-full max-h-[250px]"
            >
              <RadialBarChart
                data={[{ name: 'score', value: seoAnalysis.seoScore, fill: 'var(--color-score)' }]}
                startAngle={90}
                endAngle={-270}
                innerRadius="70%"
                outerRadius="100%"
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar
                  dataKey="value"
                  background={{ fill: 'hsla(var(--muted))' }}
                  cornerRadius={10}
                />
                 <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
              </RadialBarChart>
            </ChartContainer>
             <div className="mt-4 space-y-2">
                {seoAnalysis.suggestions.map((suggestion, index) => (
                    <p key={index} className="text-sm text-muted-foreground border-l-2 border-primary pl-3">{suggestion}</p>
                ))}
             </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
