# Supabase Setup Complete

## Database Schema

All database tables have been successfully created:

### Tables Created:
1. **users** - User accounts with roles (jobseeker/company)
2. **profiles** - Job seeker profiles with skills, experience, education
3. **companies** - Company profiles
4. **jobs** - Job postings
5. **applications** - Job applications
6. **resumes** - Resume file metadata

### Enums Created:
- `user_role`: 'jobseeker', 'company', 'job_seeker', 'employer', 'admin'
- `job_type`: 'on-site', 'remote', 'hybrid', 'full_time', 'part_time', 'internship', 'contract'
- `employment_type`: 'full-time', 'part-time', 'internship'
- `job_status`: 'draft', 'published', 'closed', 'active'
- `application_status`: 'applied', 'viewed', 'shortlisted', 'interview', 'rejected', 'submitted', 'withdrawn'

### Row Level Security (RLS)
All tables have RLS enabled with appropriate policies:
- Users can only access their own data
- Companies can view applications for their jobs
- Public can view active/published jobs and company profiles
- Companies can view applicant profiles for their job applications

## Storage Buckets

### Created Buckets:
1. **resumes** (private)
   - File size limit: 10MB
   - Allowed MIME types: application/pdf
   - Users can upload/view/delete their own resumes
   - Companies can view resumes of applicants

2. **company-logos** (public)
   - File size limit: 2MB
   - Allowed MIME types: image/jpeg, image/png, image/webp
   - Companies can upload/update/delete their own logos
   - Anyone can view company logos

## Environment Variables

Create a `.env.local` file in the project root with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://iycczkbnoozrgzrsjcga.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml5Y2N6a2Jub296cmd6cnNqY2dhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxNDMzNTUsImV4cCI6MjA3ODcxOTM1NX0.AQSCWG-8JdJfvtK8dnghsAbX0cIU9fUPHH4wLI-b160
```

**Note:** The anon key is already configured. You can also get it from: Supabase Dashboard > Settings > API

## Security Recommendations

1. **Enable Leaked Password Protection**
   - Go to Supabase Dashboard > Authentication > Settings
   - Enable "Leaked Password Protection"
   - This prevents users from using compromised passwords

## Next Steps

1. Install dependencies: `npm install`
2. Set up `.env.local` with your Supabase credentials
3. Test the application:
   - Sign up as a job seeker
   - Sign up as a company
   - Create job postings
   - Apply to jobs
   - Upload resumes

## Database Status

- ✅ All tables created
- ✅ All RLS policies configured
- ✅ All indexes created
- ✅ Storage buckets configured
- ✅ Storage policies configured

## Automatic User Creation

A database trigger has been set up to automatically create a user in the `public.users` table when someone signs up via Supabase Auth. The trigger:

- Automatically creates a user record when `auth.users` is created
- Sets the role from the user metadata (`role` field) during signup
- Defaults to 'jobseeker' if no role is specified

The signup functions pass the role in the metadata:
- Job seeker signup: `role: 'jobseeker'`
- Company signup: `role: 'company'`

## Important Notes

- Job status: Use 'active' for published jobs (both 'active' and 'published' are supported)
- Application status: Use 'applied', 'viewed', 'shortlisted', 'interview', 'rejected'
- Job type: Use 'on-site', 'remote', or 'hybrid'
- Employment type: Use 'full-time', 'part-time', or 'internship'
- User creation: Automatic via database trigger - no manual user creation needed

