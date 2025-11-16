import { Company } from '@/lib/types'

export const mockCompanies: Company[] = [
  {
    id: '1',
    name: 'TechCorp',
    logo: '/logos/techcorp.png',
    website: 'https://techcorp.com',
    industry: 'Technology',
    size: '201-500',
    description: 'A leading technology company focused on innovation and excellence.',
    headquarters: 'San Francisco, CA',
    links: {
      linkedin: 'https://linkedin.com/company/techcorp',
      twitter: 'https://twitter.com/techcorp',
    },
    created_by_admin: true,
  },
  {
    id: '2',
    name: 'DataFlow Inc',
    logo: '/logos/dataflow.png',
    website: 'https://dataflow.com',
    industry: 'Technology',
    size: '51-200',
    description: 'Building the future of data analytics and business intelligence.',
    headquarters: 'New York, NY',
    links: {
      linkedin: 'https://linkedin.com/company/dataflow',
      twitter: 'https://twitter.com/dataflow',
    },
    created_by_admin: true,
  },
  {
    id: '3',
    name: 'DesignStudio',
    logo: '/logos/designstudio.png',
    website: 'https://designstudio.com',
    industry: 'Media',
    size: '11-50',
    description: 'Creative agency specializing in digital design and branding.',
    headquarters: 'Austin, TX',
    links: {
      linkedin: 'https://linkedin.com/company/designstudio',
      twitter: 'https://twitter.com/designstudio',
    },
    created_by_admin: true,
  },
]

