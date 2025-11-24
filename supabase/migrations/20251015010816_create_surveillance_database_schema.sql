/*
  # Metadata and Mass Surveillance Database Schema

  ## Overview
  This migration creates a comprehensive database structure for a web platform about metadata surveillance,
  privacy threats, and cybersecurity education.

  ## New Tables

  ### 1. `articles`
  Educational articles about metadata surveillance and privacy
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Article title
  - `slug` (text, unique) - URL-friendly identifier
  - `content` (text) - Full article content
  - `summary` (text) - Brief summary
  - `category` (text) - Article category (metadata, surveillance, privacy, etc.)
  - `tags` (text[]) - Array of tags
  - `author` (text) - Author name
  - `published_date` (timestamptz) - Publication date
  - `image_url` (text) - Featured image URL
  - `created_at` (timestamptz) - Creation timestamp

  ### 2. `videos`
  Educational videos and multimedia resources
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Video title
  - `description` (text) - Video description
  - `video_url` (text) - YouTube or video platform URL
  - `thumbnail_url` (text) - Thumbnail image URL
  - `duration` (text) - Video duration
  - `category` (text) - Video category
  - `tags` (text[]) - Array of tags
  - `created_at` (timestamptz) - Creation timestamp

  ### 3. `case_studies`
  Real-world incidents and reports about surveillance
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Case study title
  - `description` (text) - Detailed description
  - `year` (integer) - Year of incident
  - `country` (text) - Country where incident occurred
  - `impact` (text) - Impact assessment
  - `source_url` (text) - Source link
  - `category` (text) - Type of case study
  - `created_at` (timestamptz) - Creation timestamp

  ### 4. `code_examples`
  Code demonstrations of vulnerabilities and protections
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Example title
  - `description` (text) - Example description
  - `code` (text) - Source code
  - `language` (text) - Programming language
  - `type` (text) - vulnerability or protection
  - `difficulty` (text) - beginner, intermediate, advanced
  - `explanation` (text) - Detailed explanation
  - `created_at` (timestamptz) - Creation timestamp

  ### 5. `tools`
  Security and privacy tools (free and paid)
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Tool name
  - `description` (text) - Tool description
  - `category` (text) - Tool category
  - `pricing` (text) - free, paid, or freemium
  - `website_url` (text) - Official website
  - `features` (text[]) - Array of key features
  - `platform` (text[]) - Supported platforms
  - `difficulty` (text) - Ease of use rating
  - `created_at` (timestamptz) - Creation timestamp

  ### 6. `tutorials`
  Step-by-step guides for security practices
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Tutorial title
  - `description` (text) - Tutorial description
  - `content` (text) - Full tutorial content
  - `steps` (jsonb) - Structured steps
  - `category` (text) - Tutorial category
  - `difficulty` (text) - beginner, intermediate, advanced
  - `estimated_time` (text) - Time to complete
  - `tools_required` (text[]) - Required tools
  - `created_at` (timestamptz) - Creation timestamp

  ## Security
  - Enable RLS on all tables
  - Add public read access policies (educational content)
  - Authenticated users only for potential future admin features
*/

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text NOT NULL,
  summary text NOT NULL,
  category text NOT NULL,
  tags text[] DEFAULT '{}',
  author text NOT NULL DEFAULT 'Admin',
  published_date timestamptz DEFAULT now(),
  image_url text,
  created_at timestamptz DEFAULT now()
);

-- Create videos table
CREATE TABLE IF NOT EXISTS videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  video_url text NOT NULL,
  thumbnail_url text,
  duration text,
  category text NOT NULL,
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Create case_studies table
CREATE TABLE IF NOT EXISTS case_studies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  year integer NOT NULL,
  country text NOT NULL,
  impact text NOT NULL,
  source_url text,
  category text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create code_examples table
CREATE TABLE IF NOT EXISTS code_examples (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  code text NOT NULL,
  language text NOT NULL,
  type text NOT NULL CHECK (type IN ('vulnerability', 'protection')),
  difficulty text NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  explanation text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create tools table
CREATE TABLE IF NOT EXISTS tools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  pricing text NOT NULL CHECK (pricing IN ('free', 'paid', 'freemium')),
  website_url text NOT NULL,
  features text[] DEFAULT '{}',
  platform text[] DEFAULT '{}',
  difficulty text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create tutorials table
CREATE TABLE IF NOT EXISTS tutorials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  content text NOT NULL,
  steps jsonb NOT NULL DEFAULT '[]',
  category text NOT NULL,
  difficulty text NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  estimated_time text NOT NULL,
  tools_required text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE code_examples ENABLE ROW LEVEL SECURITY;
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutorials ENABLE ROW LEVEL SECURITY;

-- Create public read policies for all tables
CREATE POLICY "Anyone can read articles"
  ON articles FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read videos"
  ON videos FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read case studies"
  ON case_studies FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read code examples"
  ON code_examples FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read tools"
  ON tools FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read tutorials"
  ON tutorials FOR SELECT
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS articles_category_idx ON articles(category);
CREATE INDEX IF NOT EXISTS articles_published_date_idx ON articles(published_date DESC);
CREATE INDEX IF NOT EXISTS videos_category_idx ON videos(category);
CREATE INDEX IF NOT EXISTS case_studies_year_idx ON case_studies(year DESC);
CREATE INDEX IF NOT EXISTS code_examples_type_idx ON code_examples(type);
CREATE INDEX IF NOT EXISTS tools_category_idx ON tools(category);
CREATE INDEX IF NOT EXISTS tutorials_difficulty_idx ON tutorials(difficulty);