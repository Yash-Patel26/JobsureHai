export type UserRole = 'jobseeker' | 'company'

export interface User {
  id: string
  email: string
  role: UserRole
  created_at: string
}

export interface Profile {
  user_id: string
  name: string
  bio?: string
  mobile?: string
  photo?: string
  skills: string[]
  experience: Experience[]
  education: Education[]
  projects: Project[]
  resume_url?: string
  links: {
    linkedin?: string
    github?: string
    portfolio?: string
  }
  preferred_roles?: string[]
  preferred_locations?: string[]
}

export interface Experience {
  id: string
  job_title: string
  company: string
  start_date: string
  end_date?: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  degree: string
  institution: string
  field: string
  start_date: string
  end_date?: string
  current: boolean
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  url?: string
  start_date: string
  end_date?: string
}

export interface Company {
  id: string
  name: string
  logo?: string
  website?: string
  industry?: string
  size?: string
  description?: string
  headquarters?: string
  links: {
    linkedin?: string
    twitter?: string
  }
  created_by_admin: boolean
}

export interface Job {
  id: string
  company_id: string
  company?: Company
  title: string
  description: string
  responsibilities: string[]
  skills: string[]
  salary_min?: number
  salary_max?: number
  location: string
  experience_level: string
  job_type: 'on-site' | 'remote' | 'hybrid'
  employment_type: 'full-time' | 'part-time' | 'internship'
  status: 'active' | 'closed' | 'draft'
  views?: number
  created_at: string
}

export interface Application {
  id: string
  job_id: string
  job?: Job
  user_id: string
  user?: Profile
  resume_url: string
  cover_letter?: string
  status: 'applied' | 'viewed' | 'shortlisted' | 'interview' | 'rejected'
  notes?: string
  applied_at: string
}

export interface JobFilters {
  search?: string
  skills?: string[]
  experience_level?: string[]
  location?: string[]
  salary_min?: number
  salary_max?: number
  job_type?: ('on-site' | 'remote' | 'hybrid')[]
  company?: string[]
}

