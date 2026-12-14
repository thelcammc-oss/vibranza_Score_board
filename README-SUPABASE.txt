VIBRANZA SCOREBOARD - SUPABASE SETUP

1. Create a Supabase project.
2. Open SQL Editor and run setup.sql.
3. Open supabase.js and replace both placeholder strings with the project's
   Project URL and publishable key from Project Settings > API.
   Do not use a secret or service_role key in browser files.
4. In Supabase Authentication settings, disable public sign-ups. Create an
   Auth user for each trusted admin. Admins sign in with that email/password
   on login.html.
5. Upload all files in this folder to the same static website folder. The
   site must be served over HTTP/HTTPS; opening HTML directly as file:// may
   prevent browser requests from working.

The public dashboard reads scores from public.results. Signed-in users can
add, edit, and delete results. CSV export remains available in the admin page.
Previously saved localStorage results do not move automatically. Import any
needed old results into the results table in Supabase.
