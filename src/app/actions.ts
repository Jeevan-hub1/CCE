
'use server';

import {generateSeoContent, type GenerateSeoContentOutput} from '@/ai/flows/generate-seo-content';
import {analyzeSeoEffectiveness, type AnalyzeSeoEffectivenessOutput} from '@/ai/flows/analyze-seo-effectiveness';
import {suggestContentImprovements, type SuggestContentImprovementsOutput} from '@/ai/flows/suggest-content-improvements';
import {z} from 'zod';
import fs from 'fs/promises';
import path from 'path';

// Helper function to read and parse the .env file
async function readEnvFile() {
  const envPath = path.resolve(process.cwd(), '.env');
  try {
    const envFileContent = await fs.readFile(envPath, 'utf-8');
    // Simple parsing logic
    const envConfig: Record<string, string> = {};
    envFileContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=');
      if (key && !key.startsWith('#')) {
        const value = valueParts.join('=').trim();
        // Remove surrounding quotes if they exist
        if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
           envConfig[key.trim()] = value.slice(1, -1);
        } else {
           envConfig[key.trim()] = value;
        }
      }
    });
    return envConfig;
  } catch (error) {
    // If the file doesn't exist, return an empty object
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return {};
    }
    console.error('Error reading .env file:', error);
    throw new Error('Could not read settings.');
  }
}

// Helper function to write to the .env file
async function writeEnvFile(envConfig: Record<string, string>) {
  const envPath = path.resolve(process.cwd(), '.env');
  const envContent = Object.entries(envConfig)
    .map(([key, value]) => `${key}=${JSON.stringify(value)}`)
    .join('\n');
  try {
    await fs.writeFile(envPath, envContent, 'utf-8');
  } catch (err) {
    console.error('Error writing to .env file:', err);
    throw new Error('Could not save settings.');
  }
}


// Schemas for form validation
const generateContentSchema = z.object({
  topic: z.string().min(5, {message: 'Topic must be at least 5 characters.'}),
  keywords: z.string().min(3, {message: 'Keywords must be at least 3 characters.'}),
});

const analyzeSeoSchema = z.object({
  content: z.string().min(10, {message: 'Content must be at least 10 characters.'}),
  keywords: z.string().min(3, {message: 'Keywords must be at least 3 characters.'}),
});

const suggestImprovementsSchema = z.object({
  content: z.string().min(10, {message: 'Content must be at least 10 characters.'}),
  keywords: z.string().min(3, {message: 'Keywords must be at least 3 characters.'}),
});


// Action States
export type GenerateContentState = {
  message: string;
  data: GenerateSeoContentOutput | null;
  success: boolean;
};
export type AnalyzeSeoState = {
  message: string;
  data: AnalyzeSeoEffectivenessOutput | null;
  success: boolean;
};
export type SuggestImprovementsState = {
  message: string;
  data: SuggestContentImprovementsOutput | null;
  success: boolean;
};

// Server Actions
export async function generateContentAction(
  prevState: GenerateContentState,
  formData: FormData
): Promise<GenerateContentState> {
  const validatedFields = generateContentSchema.safeParse({
    topic: formData.get('topic'),
    keywords: formData.get('keywords'),
  });

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.issues.map(issue => issue.message).join(' ');
    return { message: `Invalid form data: ${errorMessages}`, data: null, success: false };
  }

  try {
    const generatedContent = await generateSeoContent(validatedFields.data);
    return { message: 'Content generated successfully.', data: generatedContent, success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { message: `Failed to generate content: ${errorMessage}`, data: null, success: false };
  }
}

export async function analyzeSeoAction(
  prevState: AnalyzeSeoState,
  formData: FormData
): Promise<AnalyzeSeoState> {
  const validatedFields = analyzeSeoSchema.safeParse({
    content: formData.get('content'),
    keywords: formData.get('keywords'),
  });

  if (!validatedFields.success) {
     const errorMessages = validatedFields.error.issues.map(issue => issue.message).join(' ');
    return { message: `Invalid form data: ${errorMessages}`, data: null, success: false };
  }

  try {
    const seoAnalysis = await analyzeSeoEffectiveness(validatedFields.data);
    return { message: 'Analysis successful.', data: seoAnalysis, success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { message: `Failed to analyze SEO: ${errorMessage}`, data: null, success: false };
  }
}

export async function suggestImprovementsAction(
  prevState: SuggestImprovementsState,
  formData: FormData
): Promise<SuggestImprovementsState> {
  const validatedFields = suggestImprovementsSchema.safeParse({
    content: formData.get('content'),
    keywords: formData.get('keywords'),
  });

  if (!validatedFields.success) {
     const errorMessages = validatedFields.error.issues.map(issue => issue.message).join(' ');
    return { message: `Invalid form data: ${errorMessages}`, data: null, success: false };
  }

  try {
    const improvementSuggestions = await suggestContentImprovements(validatedFields.data);
    return { message: 'Suggestions generated.', data: improvementSuggestions, success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { message: `Failed to get suggestions: ${errorMessage}`, data: null, success: false };
  }
}


const wpSettingsSchema = z.object({
  wpUrl: z.string().url(),
  wpUser: z.string(),
  wpPassword: z.string().optional(), // Make password optional
});

const googleSheetsSettingsSchema = z.object({
  gsUrl: z.string().url({ message: 'Please enter a valid URL.' }),
});

export type SettingsFormState = {
  message: string;
  success: boolean;
};

export async function saveWordPressSettings(
  prevState: SettingsFormState,
  formData: FormData
): Promise<SettingsFormState> {
  const validatedFields = wpSettingsSchema.safeParse({
    wpUrl: formData.get('wp-url'),
    wpUser: formData.get('wp-user'),
    wpPassword: formData.get('wp-password') || undefined,
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid WordPress settings.',
      success: false,
    };
  }

  const {wpUrl, wpUser, wpPassword} = validatedFields.data;

  try {
    const currentEnv = await readEnvFile();
    const updatedEnv: Record<string, string> = {
      ...currentEnv,
      WORDPRESS_SITE_URL: wpUrl,
      WORDPRESS_APP_USER: wpUser,
    };
    // Only update the password if a new one was provided
    if (wpPassword) {
      updatedEnv.WORDPRESS_APP_PASSWORD = wpPassword;
    }
    
    await writeEnvFile(updatedEnv);
    return {message: 'WordPress settings saved successfully!', success: true};
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return {message: `Failed to save settings: ${errorMessage}`, success: false};
  }
}

export async function saveGoogleSheetsSettings(
  prevState: SettingsFormState,
  formData: FormData
): Promise<SettingsFormState> {
  const validatedFields = googleSheetsSettingsSchema.safeParse({
    gsUrl: formData.get('gs-url'),
  });

  if (!validatedFields.success) {
     const errorMessages = validatedFields.error.issues.map(issue => issue.message).join(' ');
    return {
      message: `Invalid Google Sheets settings: ${errorMessages}`,
      success: false,
    };
  }

  const {gsUrl} = validatedFields.data;

  try {
    const currentEnv = await readEnvFile();
    const updatedEnv = {
      ...currentEnv,
      GOOGLE_SHEET_URL: gsUrl,
    };
    await writeEnvFile(updatedEnv);
    return {message: 'Google Sheets settings saved successfully!', success: true};
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return {message: `Failed to save settings: ${errorMessage}`, success: false};
  }
}

const addLinkFormSchema = z.object({
  sourceUrl: z.string().url({message: 'Please enter a valid source URL.'}),
  targetUrl: z.string().url({message: 'Please enter a valid target URL.'}),
  anchorText: z.string().min(1, {message: 'Anchor text cannot be empty.'}),
});

export type LinkFormState = {
  message: string;
  success: boolean;
};

export async function addInternalLink(
  prevState: LinkFormState,
  formData: FormData
): Promise<LinkFormState> {
  const validatedFields = addLinkFormSchema.safeParse({
    sourceUrl: formData.get('sourceUrl'),
    targetUrl: formData.get('targetUrl'),
    anchorText: formData.get('anchorText'),
  });

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.issues.map(issue => issue.message).join(' ');
    return {
      message: `Invalid data: ${errorMessages}`,
      success: false,
    };
  }

  const {sourceUrl, targetUrl, anchorText} = validatedFields.data;

  try {
    // In a real application, you would save this to a database.
    // For now, we'll just log it to the console.
    console.log('New internal link added:');
    console.log({sourceUrl, targetUrl, anchorText});

    // Here you would revalidate the path to show the new link
    // revalidatePath('/links');

    return {
      message: 'Internal link added successfully!',
      success: true,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return {message: `Failed to add link: ${errorMessage}`, success: false};
  }
}
