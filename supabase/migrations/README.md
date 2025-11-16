# Database Migrations

These SQL migration files need to be applied to your Supabase database. You can apply them using:

1. **Supabase Dashboard**: Go to SQL Editor and run each file in order
2. **Supabase CLI**: Run `supabase db push` if you have the CLI set up
3. **Supabase MCP**: Once write access is available, these can be applied via MCP

## Migration Order

1. `001_create_enums.sql` - Create all enum types
2. `002_create_users_table.sql` - Create users table
3. `003_create_profiles_table.sql` - Create profiles table
4. `004_create_companies_table.sql` - Create companies table
5. `005_create_jobs_table.sql` - Create jobs table
6. `006_create_applications_table.sql` - Create applications table
7. `007_create_resumes_table.sql` - Create resumes table

## Storage Buckets

After running migrations, create storage buckets:

1. **resumes** bucket - For storing resume PDFs
   - Public: false
   - File size limit: 10MB
   - Allowed MIME types: application/pdf

2. **company-logos** bucket - For storing company logos
   - Public: true
   - File size limit: 2MB
   - Allowed MIME types: image/jpeg, image/png, image/webp

## Storage Policies

After creating buckets, set up RLS policies:

### Resumes Bucket
- Users can upload their own resumes
- Users can view their own resumes
- Companies can view resumes of applicants (via applications)

### Company Logos Bucket
- Companies can upload their own logos
- Anyone can view company logos

