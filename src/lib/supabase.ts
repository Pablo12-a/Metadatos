import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

// Types primero (no dependen de supabase)
export type Article = {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  category: string;
  tags: string[];
  author: string;
  published_date: string;
  image_url: string | null;
  created_at: string;
};

export type Video = {
  id: string;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string | null;
  duration: string | null;
  category: string;
  tags: string[];
  created_at: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  description: string;
  year: number;
  country: string;
  impact: string;
  source_url: string | null;
  category: string;
  created_at: string;
};

export type CodeExample = {
  id: string;
  title: string;
  description: string;
  code: string;
  language: string;
  type: 'vulnerability' | 'protection';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  explanation: string;
  created_at: string;
};

export type Tool = {
  id: string;
  name: string;
  description: string;
  category: string;
  pricing: 'free' | 'paid' | 'freemium';
  website_url: string;
  features: string[];
  platform: string[];
  difficulty: string;
  created_at: string;
};

export type Tutorial = {
  id: string;
  title: string;
  description: string;
  content: string;
  steps: { step: number; title: string; description: string }[];
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimated_time: string;
  tools_required: string[];
  created_at: string;
};

// Client al final (después de types)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);