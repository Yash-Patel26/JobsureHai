import { Job, JobFilters } from '@/lib/types'
import { mockJobs } from '@/lib/mock-data/jobs'
import { mockCompanies } from '@/lib/mock-data/companies'

let jobs = [...mockJobs]

export async function mockGetJobs(filters?: JobFilters): Promise<Job[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredJobs = [...jobs]

      if (filters) {
        if (filters.search) {
          const searchLower = filters.search.toLowerCase()
          filteredJobs = filteredJobs.filter(
            (job) =>
              job.title.toLowerCase().includes(searchLower) ||
              job.description.toLowerCase().includes(searchLower) ||
              job.skills.some((skill) =>
                skill.toLowerCase().includes(searchLower)
              )
          )
        }

        if (filters.skills && filters.skills.length > 0) {
          filteredJobs = filteredJobs.filter((job) =>
            filters.skills!.some((skill) =>
              job.skills.some(
                (jobSkill) => jobSkill.toLowerCase() === skill.toLowerCase()
              )
            )
          )
        }

        if (filters.experience_level && filters.experience_level.length > 0) {
          filteredJobs = filteredJobs.filter((job) =>
            filters.experience_level!.includes(job.experience_level)
          )
        }

        if (filters.location && filters.location.length > 0) {
          filteredJobs = filteredJobs.filter((job) =>
            filters.location!.some((loc) =>
              job.location.toLowerCase().includes(loc.toLowerCase())
            )
          )
        }

        if (filters.salary_min) {
          filteredJobs = filteredJobs.filter(
            (job) => job.salary_max && job.salary_max >= filters.salary_min!
          )
        }

        if (filters.salary_max) {
          filteredJobs = filteredJobs.filter(
            (job) => job.salary_min && job.salary_min <= filters.salary_max!
          )
        }

        if (filters.job_type && filters.job_type.length > 0) {
          filteredJobs = filteredJobs.filter((job) =>
            filters.job_type!.includes(job.job_type)
          )
        }

        if (filters.company && filters.company.length > 0) {
          filteredJobs = filteredJobs.filter((job) =>
            filters.company!.includes(job.company_id)
          )
        }
      }

      // Filter to only show active jobs on main site (job seeker view)
      // This ensures jobs posted in portal appear on main site only when active
      filteredJobs = filteredJobs.filter((job) => job.status === 'active')

      // Add company data
      filteredJobs = filteredJobs.map((job) => {
        const company = mockCompanies.find((c) => c.id === job.company_id)
        return { ...job, company }
      })

      resolve(filteredJobs)
    }, 600)
  })
}

export async function mockGetJob(jobId: string): Promise<Job | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const job = jobs.find((j) => j.id === jobId)
      if (job) {
        const company = mockCompanies.find((c) => c.id === job.company_id)
        resolve({ ...job, company })
      } else {
        resolve(null)
      }
    }, 400)
  })
}

export async function mockCreateJob(
  companyId: string,
  jobData: Omit<Job, 'id' | 'company_id' | 'created_at' | 'views'>
): Promise<Job> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newJob: Job = {
        ...jobData,
        id: `job-${Date.now()}`,
        company_id: companyId,
        views: 0,
        created_at: new Date().toISOString(),
        status: jobData.status || 'draft',
      }
      jobs.push(newJob)
      const company = mockCompanies.find((c) => c.id === companyId)
      resolve({ ...newJob, company })
    }, 800)
  })
}

export async function mockUpdateJob(
  jobId: string,
  jobData: Partial<Job>
): Promise<Job | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = jobs.findIndex((j) => j.id === jobId)
      if (index >= 0) {
        jobs[index] = { ...jobs[index], ...jobData }
        const company = mockCompanies.find(
          (c) => c.id === jobs[index].company_id
        )
        resolve({ ...jobs[index], company })
      } else {
        resolve(null)
      }
    }, 600)
  })
}

export async function mockDeleteJob(jobId: string): Promise<boolean> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = jobs.findIndex((j) => j.id === jobId)
      if (index >= 0) {
        jobs.splice(index, 1)
        resolve(true)
      } else {
        resolve(false)
      }
    }, 400)
  })
}

export async function mockGetCompanyJobs(companyId: string): Promise<Job[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const companyJobs = jobs.filter((j) => j.company_id === companyId)
      const company = mockCompanies.find((c) => c.id === companyId)
      resolve(
        companyJobs.map((job) => ({
          ...job,
          company,
        }))
      )
    }, 500)
  })
}

