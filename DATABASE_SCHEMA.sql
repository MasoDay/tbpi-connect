-- TBPI Connect Database Schema
-- Run this in Supabase SQL Editor

-- ============================================================================
-- Profiles Table (TBPI Survivor Profiles)
-- ============================================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  email TEXT UNIQUE,
  first_name TEXT,
  last_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  injury_side TEXT CHECK (injury_side IN ('left', 'right', 'bilateral')),
  injury_type TEXT CHECK (injury_type IN ('complete', 'partial', 'avulsion')),
  years_since_injury INTEGER,
  recovery_stage TEXT CHECK (recovery_stage IN ('acute', 'early-rehab', 'active-recovery', 'plateau', 'maintenance')),
  location TEXT,
  interests TEXT[],
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Public read
CREATE POLICY "Anyone can read profiles" ON profiles
  FOR SELECT USING (true);

-- Users can update own profile
CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Users can insert own profile
CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- ============================================================================
-- Resources Table (Guides, Articles, PT Protocols, etc.)
-- ============================================================================
CREATE TABLE resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT CHECK (category IN ('guide', 'research', 'pt-protocol', 'story', 'expert-interview', 'tool')),
  content TEXT,
  author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  tags TEXT[],
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Enable RLS
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

-- Anyone can read resources
CREATE POLICY "Anyone can read resources" ON resources
  FOR SELECT USING (true);

-- Only authors can write resources
CREATE POLICY "Authors can create resources" ON resources
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update own resources" ON resources
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Authors can delete own resources" ON resources
  FOR DELETE USING (auth.uid() = author_id);

-- ============================================================================
-- Connections Table (Peer Matching/Partnerships)
-- ============================================================================
CREATE TABLE connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  initiator_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  recipient_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'inactive')),
  match_score FLOAT,
  reason TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  UNIQUE(initiator_id, recipient_id)
);

-- Enable RLS
ALTER TABLE connections ENABLE ROW LEVEL SECURITY;

-- Users can read their own connections
CREATE POLICY "Users can read own connections" ON connections
  FOR SELECT USING (
    auth.uid() = initiator_id OR auth.uid() = recipient_id
  );

-- Users can create connection requests
CREATE POLICY "Users can create connections" ON connections
  FOR INSERT WITH CHECK (auth.uid() = initiator_id);

-- Users can update own connections
CREATE POLICY "Users can update own connections" ON connections
  FOR UPDATE USING (
    auth.uid() = initiator_id OR auth.uid() = recipient_id
  );

-- ============================================================================
-- Testimonials Table (Recovery Stories, Advice, Celebrations)
-- ============================================================================
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT,
  category TEXT CHECK (category IN ('recovery-story', 'advice', 'celebration', 'challenge')),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Enable RLS
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Anyone can read testimonials
CREATE POLICY "Anyone can read testimonials" ON testimonials
  FOR SELECT USING (true);

-- Authors can write testimonials
CREATE POLICY "Authors can create testimonials" ON testimonials
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update own testimonials" ON testimonials
  FOR UPDATE USING (auth.uid() = author_id);

-- ============================================================================
-- Comments Table (On Resources and Testimonials)
-- ============================================================================
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_id UUID REFERENCES resources(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Enable RLS
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Anyone can read comments
CREATE POLICY "Anyone can read comments" ON comments
  FOR SELECT USING (true);

-- Authors can create comments
CREATE POLICY "Users can create comments" ON comments
  FOR INSERT WITH CHECK (auth.uid() = author_id);

-- Authors can update own comments
CREATE POLICY "Users can update own comments" ON comments
  FOR UPDATE USING (auth.uid() = author_id);

-- ============================================================================
-- Indexes for Performance
-- ============================================================================
CREATE INDEX idx_profiles_injury_side ON profiles(injury_side);
CREATE INDEX idx_profiles_recovery_stage ON profiles(recovery_stage);
CREATE INDEX idx_profiles_location ON profiles(location);
CREATE INDEX idx_resources_category ON resources(category);
CREATE INDEX idx_resources_author_id ON resources(author_id);
CREATE INDEX idx_connections_initiator ON connections(initiator_id);
CREATE INDEX idx_connections_recipient ON connections(recipient_id);
CREATE INDEX idx_connections_status ON connections(status);
CREATE INDEX idx_testimonials_author_id ON testimonials(author_id);
CREATE INDEX idx_comments_resource_id ON comments(resource_id);

-- ============================================================================
-- Setup Complete
-- ============================================================================
-- Next: Set up authentication in Supabase Dashboard
-- 1. Go to Authentication → Providers
-- 2. Enable Email provider
-- 3. Enable Google OAuth (optional)
-- 4. Configure application URL and redirect URLs
