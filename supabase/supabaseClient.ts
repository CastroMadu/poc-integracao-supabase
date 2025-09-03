import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://azjjolodaaysselhvdqq.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF6ampvbG9kYWF5c3NlbGh2ZHFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5MjM2MzYsImV4cCI6MjA3MjQ5OTYzNn0.VBaL622Iev98LRvUiEKrHnAxZMZdxRCZzLbByHekNjY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
