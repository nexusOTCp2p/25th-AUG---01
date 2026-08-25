-- Supabase SQL Schema for OTCEX P2P Marketplace
-- Complete Database Architecture (Admin Controls <-> Users <-> Dashboard)

-- 1. Users Table
CREATE TABLE public.users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'merchant', -- 'admin' or 'merchant'
  display_name TEXT NOT NULL,
  entity_name TEXT,
  jurisdiction TEXT,
  tier TEXT DEFAULT 'Pending Verification',
  bond_deposit_usd NUMERIC DEFAULT 0,
  active_orders_count INTEGER DEFAULT 0,
  completed_trades_count INTEGER DEFAULT 0,
  completion_rate NUMERIC DEFAULT 0,
  usdt_balance NUMERIC DEFAULT 0,
  inr_balance NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. KYC Applications (Level 1 & Level 2)
CREATE TABLE public.kyc_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  level INTEGER NOT NULL, -- 1 for Basic, 2 for Merchant
  full_name TEXT NOT NULL,
  phone_number TEXT,
  document_type TEXT,
  document_number TEXT,
  trading_volume_expected TEXT,
  payment_methods TEXT[],
  status TEXT DEFAULT 'PROCESSING', -- 'PROCESSING', 'APPROVED', 'REJECTED'
  admin_notes TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  reviewed_at TIMESTAMP WITH TIME ZONE
);

-- 3. Market Offers (Advertisements)
CREATE TABLE public.market_offers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  merchant_name TEXT NOT NULL,
  merchant_avatar TEXT,
  verified_tier TEXT,
  is_online BOOLEAN DEFAULT true,
  trades_count INTEGER DEFAULT 0,
  completion_rate NUMERIC DEFAULT 0,
  avg_release_time_minutes NUMERIC DEFAULT 0,
  trade_type TEXT NOT NULL,
  asset TEXT NOT NULL,
  fiat_currency TEXT NOT NULL,
  price_per_unit NUMERIC NOT NULL,
  market_price_delta_percent NUMERIC DEFAULT 0,
  available_amount NUMERIC NOT NULL,
  min_limit_fiat NUMERIC NOT NULL,
  max_limit_fiat NUMERIC NOT NULL,
  payment_methods TEXT[] NOT NULL,
  deposit_bond_locked_usd NUMERIC DEFAULT 0,
  upi_id TEXT,
  bank_name TEXT,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Escrows (Transactions)
CREATE TABLE public.escrows (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  offer_id UUID REFERENCES public.market_offers(id) ON DELETE CASCADE,
  buyer_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  seller_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  trade_type TEXT NOT NULL,
  asset TEXT NOT NULL,
  crypto_amount NUMERIC NOT NULL,
  fiat_amount NUMERIC NOT NULL,
  fiat_currency TEXT NOT NULL,
  counterparty_name TEXT NOT NULL,
  counterparty_tier TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  status TEXT NOT NULL, -- 'LOCKED', 'FIAT_SENT', 'COMPLETED', 'DISPUTED'
  initiated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  bank_reference TEXT,
  escrow_contract_id TEXT NOT NULL,
  time_remaining_seconds INTEGER NOT NULL
);

-- 5. Chat Threads
CREATE TABLE public.chat_threads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ad_id UUID REFERENCES public.market_offers(id) ON DELETE CASCADE,
  merchant_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  last_message TEXT,
  last_message_timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. Chat Messages
CREATE TABLE public.chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  thread_id UUID REFERENCES public.chat_threads(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  is_system BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Withdrawals (Crypto / Fiat)
CREATE TABLE public.withdrawals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  asset TEXT NOT NULL, -- 'USDT', 'INR'
  amount NUMERIC NOT NULL,
  destination_address TEXT NOT NULL, -- Wallet address or Bank account
  status TEXT DEFAULT 'PROCESSING', -- 'PROCESSING', 'COMPLETED', 'REJECTED'
  tx_hash TEXT,
  requested_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  processed_at TIMESTAMP WITH TIME ZONE
);

-- =========================================================================
-- OPTIONAL: Disable Row Level Security (RLS) for initial prototyping
-- =========================================================================
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.kyc_applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.market_offers DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.escrows DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_threads DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.withdrawals DISABLE ROW LEVEL SECURITY;
