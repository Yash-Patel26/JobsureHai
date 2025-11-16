# JobSure - Job Marketplace Platform

A modern job marketplace platform built with Next.js 14, TypeScript, Tailwind CSS, and ShadCN UI. This is a frontend-only implementation with mock data, ready for backend integration.

## Features

### Job Seekers
- **Profile Management**: Create and manage comprehensive profiles with skills, experience, education, and projects
- **Resume Management**: Upload PDF resumes and use the resume builder (coming soon)
- **Job Search**: Browse jobs with advanced filters (location, salary, job type, experience level)
- **Application Tracking**: Track application status and manage all applications in one place
- **Apply to Jobs**: Submit applications with resume selection and optional cover letters

### Companies
- **Company Dashboard**: Overview with stats, recent jobs, and applications
- **Company Profile**: Manage company information, logo, and social links
- **Job Posting**: Create, edit, and manage job postings with all required fields
- **Application Inbox**: Review applicants, update status, add notes, and contact candidates

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── (auth)/           # Authentication pages
│   ├── (jobseeker)/      # Job seeker pages
│   ├── (company)/        # Company pages
│   ├── jobs/             # Public job listings
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── ui/              # ShadCN UI base components
│   └── ...              # Custom components
├── contexts/            # React contexts (auth)
├── lib/                 # Utilities and mock data
│   ├── mock-api/        # Mock API functions
│   ├── mock-data/       # Sample data
│   └── types.ts         # TypeScript types
└── public/              # Static assets
```

## Mock Authentication

The platform uses mock authentication for demonstration. Multiple dummy accounts are available:

### Job Seeker Accounts

1. **Alexandra Chen (Full Profile)**
   - Email: `alex@example.com`
   - Password: `password123`
   - *This account has a complete profile with experience, education, and projects*

2. **Job Seeker Account**
   - Email: `jobseeker@example.com`
   - Password: `password`

3. **John Doe Account**
   - Email: `john@example.com`
   - Password: `demo123`

### Company Accounts

1. **Company Account**
   - Email: `company@example.com`
   - Password: `company123`

2. **TechCorp Account**
   - Email: `techcorp@example.com`
   - Password: `admin123`

**Note:** All credentials are displayed on the login page with a convenient "Use" button to auto-fill the form.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Features Implemented

✅ Complete authentication flow (signup, login, forgot password)
✅ Job seeker profile management
✅ Resume upload interface
✅ Job search with filters
✅ Job application system
✅ Company dashboard
✅ Company profile management
✅ Job posting creation and editing
✅ Application inbox for companies
✅ Responsive design
✅ Error handling and loading states

## Next Steps

This is a frontend-only implementation. To make it production-ready:

1. **Backend Integration**: Replace mock API functions with real Supabase/API calls
2. **Database Setup**: Set up Supabase database with proper schema and RLS policies
3. **File Storage**: Configure Supabase Storage for resumes and company logos
4. **Email Service**: Integrate email service for notifications
5. **Resume Builder**: Complete the resume builder functionality
6. **PDF Export**: Implement PDF export for resumes

## License

MIT
