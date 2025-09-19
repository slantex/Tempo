CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  subscription_status TEXT DEFAULT 'trial',
  subscription_plan TEXT DEFAULT 'starter',
  trial_ends_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '14 days'),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.customers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.equipment (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID REFERENCES public.customers(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  model TEXT,
  serial_number TEXT,
  manufacturer TEXT,
  installation_date DATE,
  warranty_expires DATE,
  maintenance_interval_days INTEGER DEFAULT 90,
  last_service_date DATE,
  next_service_due DATE,
  status TEXT DEFAULT 'good' CHECK (status IN ('good', 'due_soon', 'overdue', 'needs_attention')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.service_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  equipment_id UUID REFERENCES public.equipment(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  service_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  service_type TEXT NOT NULL,
  description TEXT NOT NULL,
  parts_used TEXT,
  labor_hours DECIMAL(4,2),
  cost DECIMAL(10,2),
  photos TEXT[], -- Array of photo URLs
  next_service_date DATE,
  technician_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.maintenance_reminders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  equipment_id UUID REFERENCES public.equipment(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  reminder_date DATE NOT NULL,
  reminder_type TEXT DEFAULT 'maintenance' CHECK (reminder_type IN ('maintenance', 'warranty', 'inspection')),
  message TEXT,
  is_sent BOOLEAN DEFAULT FALSE,
  notification_method TEXT DEFAULT 'email' CHECK (notification_method IN ('email', 'sms', 'both')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_reminders ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DROP POLICY IF EXISTS "Users can view own profile" ON public.users;
CREATE POLICY "Users can view own profile"
ON public.users FOR SELECT
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
CREATE POLICY "Users can update own profile"
ON public.users FOR UPDATE
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can view own customers" ON public.customers;
CREATE POLICY "Users can view own customers"
ON public.customers FOR ALL
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage own equipment" ON public.equipment;
CREATE POLICY "Users can manage own equipment"
ON public.equipment FOR ALL
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage own service logs" ON public.service_logs;
CREATE POLICY "Users can manage own service logs"
ON public.service_logs FOR ALL
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage own reminders" ON public.maintenance_reminders;
CREATE POLICY "Users can manage own reminders"
ON public.maintenance_reminders FOR ALL
USING (auth.uid() = user_id);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.users;
ALTER PUBLICATION supabase_realtime ADD TABLE public.customers;
ALTER PUBLICATION supabase_realtime ADD TABLE public.equipment;
ALTER PUBLICATION supabase_realtime ADD TABLE public.service_logs;
ALTER PUBLICATION supabase_realtime ADD TABLE public.maintenance_reminders;

-- Functions
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update equipment status based on service dates
CREATE OR REPLACE FUNCTION public.update_equipment_status()
RETURNS TRIGGER AS $$
BEGIN
  -- Update equipment status based on next service due date
  UPDATE public.equipment
  SET 
    status = CASE
      WHEN next_service_due < CURRENT_DATE THEN 'overdue'
      WHEN next_service_due <= CURRENT_DATE + INTERVAL '7 days' THEN 'due_soon'
      ELSE 'good'
    END,
    updated_at = NOW()
  WHERE id = NEW.equipment_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to update equipment status when service log is added
DROP TRIGGER IF EXISTS on_service_log_created ON public.service_logs;
CREATE TRIGGER on_service_log_created
  AFTER INSERT ON public.service_logs
  FOR EACH ROW EXECUTE FUNCTION public.update_equipment_status();