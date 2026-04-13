import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://kqpoocwjpxvtlbhimtnt.supabase.co'
const supabaseKey = 'sb_publishable_W7qykH1QVkToInACsDGXGA_Q_60AF2i' // Make sure this is your long key!

export const supabase = createClient(supabaseUrl, supabaseKey)