-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE,
    role TEXT NOT NULL CHECK (role IN ('owner', 'warehouse_manager')),
    location TEXT CHECK (location IN ('Dubai', 'China', 'Bangladesh')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- PROCUREMENT REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.procurement_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_name TEXT NOT NULL,
    item_details TEXT,
    quantity INTEGER NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('pending', 'quoted', 'approved', 'purchased', 'shipped')),
    quote_amount DECIMAL(10, 2),
    warehouse_location TEXT CHECK (warehouse_location IN ('Dubai', 'China')),
    manager_id UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- SHIPMENTS TABLE
CREATE TABLE IF NOT EXISTS public.shipments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_number TEXT UNIQUE NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('client_owned', 'business_sourced')),
    origin TEXT NOT NULL CHECK (origin IN ('Dubai', 'China')),
    destination TEXT NOT NULL DEFAULT 'Bangladesh',
    status TEXT NOT NULL CHECK (status IN ('at_origin', 'in_transit', 'arrived_bd', 'ready_for_pickup', 'delivered')),
    owner_id UUID REFERENCES public.users(id),
    cost DECIMAL(10, 2),
    client_name TEXT,
    client_phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- DUMMY DATA FOR MVP
INSERT INTO public.users (id, email, role, location) VALUES 
('00000000-0000-0000-0000-000000000001', 'owner@logistics.com', 'owner', NULL),
('00000000-0000-0000-0000-000000000002', 'dubai@logistics.com', 'warehouse_manager', 'Dubai'),
('00000000-0000-0000-0000-000000000003', 'china@logistics.com', 'warehouse_manager', 'China'),
('00000000-0000-0000-0000-000000000004', 'bd@logistics.com', 'warehouse_manager', 'Bangladesh');

-- Set up Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.procurement_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;

-- For the MVP, we will allow all access (In production, restrict to authenticated users based on role)
CREATE POLICY "Allow all access to users" ON public.users FOR ALL USING (true);
CREATE POLICY "Allow all access to procurement_requests" ON public.procurement_requests FOR ALL USING (true);
CREATE POLICY "Allow all access to shipments" ON public.shipments FOR ALL USING (true);
