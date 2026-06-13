import { createClient } from '@supabase/supabase-js'

// You can find these keys in your Supabase Dashboard under Project Settings > API
const supabaseUrl = 'https://lwgeoyioogriwdecwkdy.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx3Z2VveWlvb2dyaXdkZWN3a2R5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEzNTg3MTYsImV4cCI6MjA5NjkzNDcxNn0.RhvTc-hHtz9mHPet1ecWPo2TVWTSnJGwly2z4VjywLo'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)