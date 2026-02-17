
-- Site settings table (single row for global config)
CREATE TABLE public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  logo_url text,
  hero_title text DEFAULT 'We Vibe Media',
  hero_subtitle text DEFAULT 'Stories that grow creators & brands',
  hero_description text DEFAULT 'We craft content that resonates, engages, and drives real growth for creators and brands.',
  about_text text,
  email text DEFAULT 'hello@wevibemedia.com',
  phone text DEFAULT '+91 98765 43210',
  location text DEFAULT 'Mumbai, India',
  instagram_url text,
  youtube_url text,
  linkedin_url text,
  twitter_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Site settings are publicly readable"
ON public.site_settings FOR SELECT USING (true);

CREATE POLICY "Admins can update site settings"
ON public.site_settings FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert site settings"
ON public.site_settings FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Insert default row
INSERT INTO public.site_settings (hero_title, hero_subtitle, hero_description, email, phone, location)
VALUES ('We Vibe Media', 'Stories that grow creators & brands', 'We craft content that resonates, engages, and drives real growth for creators and brands.', 'hello@wevibemedia.com', '+91 98765 43210', 'Mumbai, India');

-- Team members table
CREATE TABLE public.team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  photo_url text,
  is_founder boolean NOT NULL DEFAULT false,
  display_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Team members are publicly readable"
ON public.team_members FOR SELECT USING (true);

CREATE POLICY "Admins can manage team members"
ON public.team_members FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update team members"
ON public.team_members FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete team members"
ON public.team_members FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Clients table (for marquee/logos)
CREATE TABLE public.clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  logo_url text,
  display_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Clients are publicly readable"
ON public.clients FOR SELECT USING (true);

CREATE POLICY "Admins can manage clients"
ON public.clients FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update clients"
ON public.clients FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete clients"
ON public.clients FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Update triggers
CREATE TRIGGER update_site_settings_updated_at
BEFORE UPDATE ON public.site_settings
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_team_members_updated_at
BEFORE UPDATE ON public.team_members
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
