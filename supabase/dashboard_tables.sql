-- Supabase Schema for Meetings, Briefs, and Outreach Assets

-- 1. Meetings Table
CREATE TABLE IF NOT EXISTS public.meetings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    meeting_date TIMESTAMP WITH TIME ZONE NOT NULL,
    attendees TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. Meeting Briefs Table
CREATE TABLE IF NOT EXISTS public.meeting_briefs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    prospect_name TEXT NOT NULL,
    company_name TEXT NOT NULL,
    role TEXT,
    brief_content JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 3. Outreach Assets Table
CREATE TABLE IF NOT EXISTS public.outreach_assets (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    target_account TEXT NOT NULL,
    campaign_type TEXT NOT NULL,
    personalization_level TEXT,
    asset_content TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Row Level Security (RLS)
ALTER TABLE public.meetings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_briefs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outreach_assets ENABLE ROW LEVEL SECURITY;

-- Policies for Meetings
CREATE POLICY "Users can view their own meetings" ON public.meetings
    FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own meetings" ON public.meetings
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policies for Meeting Briefs
CREATE POLICY "Users can view their own briefs" ON public.meeting_briefs
    FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own briefs" ON public.meeting_briefs
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policies for Outreach Assets
CREATE POLICY "Users can view their own assets" ON public.outreach_assets
    FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own assets" ON public.outreach_assets
    FOR INSERT WITH CHECK (auth.uid() = user_id);
