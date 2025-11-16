export const APPLICATION_STATUSES = [
  'applied',
  'viewed',
  'shortlisted',
  'interview',
  'rejected',
] as const

export const JOB_TYPES = ['on-site', 'remote', 'hybrid'] as const

export const EMPLOYMENT_TYPES = ['full-time', 'part-time', 'internship'] as const

export const EXPERIENCE_LEVELS = [
  'entry',
  'mid',
  'senior',
  'executive',
] as const

export const COMPANY_SIZES = [
  '1-10',
  '11-50',
  '51-200',
  '201-500',
  '501-1000',
  '1000+',
] as const

export const INDUSTRIES = [
  'Technology',
  'Finance',
  'Healthcare',
  'Education',
  'Retail',
  'Manufacturing',
  'Consulting',
  'Media',
  'Real Estate',
  'Other',
] as const

export const STATUS_COLORS: Record<string, string> = {
  applied: 'bg-blue-100 text-blue-800',
  viewed: 'bg-purple-100 text-purple-800',
  shortlisted: 'bg-green-100 text-green-800',
  interview: 'bg-yellow-100 text-yellow-800',
  rejected: 'bg-red-100 text-red-800',
  active: 'bg-green-100 text-green-800',
  closed: 'bg-gray-100 text-gray-800',
  draft: 'bg-yellow-100 text-yellow-800',
}

export const STATUS_LABELS: Record<string, string> = {
  applied: 'Applied',
  viewed: 'Viewed',
  shortlisted: 'Shortlisted',
  interview: 'Interview',
  rejected: 'Rejected',
  active: 'Active',
  closed: 'Closed',
  draft: 'Draft',
}

