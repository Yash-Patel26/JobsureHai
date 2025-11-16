import { Company } from '@/lib/types'
import { mockCompanies } from '@/lib/mock-data/companies'

let companies = [...mockCompanies]

// Map userId to companyId for self-registered companies
const USER_COMPANY_MAP: Record<string, string> = {
  'company-1': '1',
  'company-2': '2',
}

export async function mockGetCompany(companyId: string): Promise<Company | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const company = companies.find((c) => c.id === companyId)
      resolve(company || null)
    }, 400)
  })
}

export async function mockUpdateCompany(
  companyId: string,
  data: Partial<Company>
): Promise<Company | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = companies.findIndex((c) => c.id === companyId)
      if (index >= 0) {
        companies[index] = { ...companies[index], ...data }
        resolve(companies[index])
      } else {
        resolve(null)
      }
    }, 600)
  })
}

export async function mockGetCompanyByUserId(
  userId: string
): Promise<Company | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Check if user has a mapped company, otherwise try to find by userId pattern
      const companyId = USER_COMPANY_MAP[userId] || userId.replace('company-', '')
      const company = companies.find((c) => c.id === companyId)
      resolve(company || null)
    }, 400)
  })
}

export async function mockCreateCompany(data: {
  userId: string
  name: string
  industry?: string
  size?: string
  created_by_admin: boolean
}): Promise<Company> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newCompany: Company = {
        id: `company-${Date.now()}`,
        name: data.name,
        industry: data.industry,
        size: data.size,
        description: '',
        headquarters: '',
        links: {},
        created_by_admin: data.created_by_admin,
      }
      companies.push(newCompany)
      // Map userId to companyId
      USER_COMPANY_MAP[data.userId] = newCompany.id
      resolve(newCompany)
    }, 600)
  })
}

