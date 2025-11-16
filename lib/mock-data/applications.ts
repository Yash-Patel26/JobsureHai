import { Application } from '@/lib/types'

export const mockApplications: Application[] = [
  {
    id: 'app-1',
    job_id: '1',
    user_id: 'user-1',
    resume_url: '/resumes/john-doe-resume.pdf',
    cover_letter: 'I am excited to apply for the Senior Frontend Developer position...',
    status: 'shortlisted',
    applied_at: '2024-01-16T10:30:00Z',
  },
  {
    id: 'app-2',
    job_id: '2',
    user_id: 'user-1',
    resume_url: '/resumes/john-doe-resume.pdf',
    cover_letter: 'I would like to apply for the Full Stack Engineer role...',
    status: 'viewed',
    applied_at: '2024-01-21T14:00:00Z',
  },
]

