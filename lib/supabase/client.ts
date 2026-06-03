import { createBrowserClient } from '@supabase/ssr';
import { Course } from './types';

export function createClient() {
  let url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  if (url && !url.startsWith('http://') && !url.startsWith('https://')) {
    url = `https://${url.trim()}.supabase.co`;
  }
  return createBrowserClient(
    url,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
