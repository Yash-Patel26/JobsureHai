import { User, UserRole } from '@/lib/types'

// Mock user credentials: email -> password
const MOCK_CREDENTIALS: Record<string, string> = {
  'alex@example.com': 'password123',
  'jobseeker@example.com': 'password',
  'john@example.com': 'demo123',
  'company@example.com': 'company123',
  'techcorp@example.com': 'admin123',
}

const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    email: 'alex@example.com',
    role: 'jobseeker',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-2',
    email: 'jobseeker@example.com',
    role: 'jobseeker',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-3',
    email: 'john@example.com',
    role: 'jobseeker',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'company-1',
    email: 'company@example.com',
    role: 'company',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'company-2',
    email: 'techcorp@example.com',
    role: 'company',
    created_at: '2024-01-01T00:00:00Z',
  },
]

export async function mockLogin(
  email: string,
  password: string
): Promise<{ user: User; token: string } | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = MOCK_USERS.find((u) => u.email === email.toLowerCase())
      const correctPassword = MOCK_CREDENTIALS[email.toLowerCase()]
      
      if (user && correctPassword && password === correctPassword) {
        resolve({
          user,
          token: `mock-token-${user.id}`,
        })
      } else {
        resolve(null)
      }
    }, 1000)
  })
}

// Export credentials for display on login page
export const DUMMY_CREDENTIALS = {
  jobseekers: [
    { email: 'alex@example.com', password: 'password123', name: 'Alexandra Chen (Full Profile)' },
    { email: 'jobseeker@example.com', password: 'password', name: 'Job Seeker Account' },
    { email: 'john@example.com', password: 'demo123', name: 'John Doe Account' },
  ],
  companies: [
    { email: 'company@example.com', password: 'company123', name: 'Company Account' },
    { email: 'techcorp@example.com', password: 'admin123', name: 'TechCorp Account' },
  ],
}

export async function mockSignup(
  email: string,
  password: string,
  name: string
): Promise<{ user: User; token: string } | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const existingUser = MOCK_USERS.find((u) => u.email === email)
      if (existingUser) {
        resolve(null)
      } else {
        const newUser: User = {
          id: `user-${Date.now()}`,
          email,
          role: 'jobseeker',
          created_at: new Date().toISOString(),
        }
        MOCK_USERS.push(newUser)
        MOCK_CREDENTIALS[email.toLowerCase()] = password
        resolve({
          user: newUser,
          token: `mock-token-${newUser.id}`,
        })
      }
    }, 1000)
  })
}

export async function mockCompanySignup(
  email: string,
  password: string,
  companyName: string,
  industry?: string,
  size?: string
): Promise<{ user: User; token: string } | null> {
  return new Promise((resolve) => {
    setTimeout(async () => {
      const existingUser = MOCK_USERS.find((u) => u.email === email.toLowerCase())
      if (existingUser) {
        resolve(null)
      } else {
        const userId = `company-${Date.now()}`
        const newUser: User = {
          id: userId,
          email: email.toLowerCase(),
          role: 'company',
          created_at: new Date().toISOString(),
        }
        MOCK_USERS.push(newUser)
        MOCK_CREDENTIALS[email.toLowerCase()] = password

        // Create company profile
        const { mockCreateCompany } = await import('@/lib/mock-api/company')
        await mockCreateCompany({
          userId,
          name: companyName,
          industry: industry || '',
          size: size || '',
          created_by_admin: false,
        })

        resolve({
          user: newUser,
          token: `mock-token-${newUser.id}`,
        })
      }
    }, 1000)
  })
}

export async function mockLogout(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve()
    }, 300)
  })
}

export async function mockGetCurrentUser(token: string): Promise<User | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const userId = token.replace('mock-token-', '')
      const user = MOCK_USERS.find((u) => u.id === userId)
      resolve(user || null)
    }, 300)
  })
}

export async function mockGetUserById(userId: string): Promise<User | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = MOCK_USERS.find((u) => u.id === userId)
      resolve(user || null)
    }, 300)
  })
}

