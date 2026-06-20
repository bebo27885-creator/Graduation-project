import { createClient } from '@supabase/supabase-js';

// المعلومات دي جيبها من ملف .env.local عندك
const supabaseUrl = 'https://pjvvrillcoprwqemtsah.supabase.co'; 
const supabaseKey = 'sb_publishable_XU18UFj6PCeYZZfsjC9riA_82tBBLhd'; 

export const supabase = createClient(supabaseUrl, supabaseKey);