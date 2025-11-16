import { Application } from '@/lib/types'
import { mockApplications } from '@/lib/mock-data/applications'
import { mockGetJob } from './jobs'
import { mockGetProfile } from './profile'

let applications = [...mockApplications]

export async function mockCreateApplication(
  jobId: string,
  userId: string,
  resumeUrl: string,
  coverLetter?: string
): Promise<Application> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newApplication: Application = {
        id: `app-${Date.now()}`,
        job_id: jobId,
        user_id: userId,
        resume_url: resumeUrl,
        cover_letter: coverLetter,
        status: 'applied',
        applied_at: new Date().toISOString(),
      }
      applications.push(newApplication)
      resolve(newApplication)
    }, 800)
  })
}

export async function mockGetUserApplications(
  userId: string
): Promise<Application[]> {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const userApps = applications.filter((app) => app.user_id === userId)
      const appsWithDetails = await Promise.all(
        userApps.map(async (app) => {
          const job = await mockGetJob(app.job_id)
          return { ...app, job }
        })
      )
      resolve(appsWithDetails)
    }, 600)
  })
}

export async function mockGetJobApplications(
  jobId: string
): Promise<Application[]> {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const jobApps = applications.filter((app) => app.job_id === jobId)
      const appsWithDetails = await Promise.all(
        jobApps.map(async (app) => {
          const profile = await mockGetProfile(app.user_id)
          return { ...app, user: profile || undefined }
        })
      )
      resolve(appsWithDetails)
    }, 600)
  })
}

export async function mockGetCompanyApplications(
  companyId: string
): Promise<Application[]> {
  return new Promise(async (resolve) => {
    setTimeout(async () => {
      const { mockGetCompanyJobs } = await import('./jobs')
      const companyJobs = await mockGetCompanyJobs(companyId)
      const jobIds = companyJobs.map((job) => job.id)
      const companyApps = applications.filter((app) =>
        jobIds.includes(app.job_id)
      )
      const appsWithDetails = await Promise.all(
        companyApps.map(async (app) => {
          const job = companyJobs.find((j) => j.id === app.job_id)
          const profile = await mockGetProfile(app.user_id)
          return { ...app, job, user: profile || undefined }
        })
      )
      resolve(appsWithDetails)
    }, 800)
  })
}

export async function mockUpdateApplicationStatus(
  applicationId: string,
  status: Application['status'],
  notes?: string
): Promise<Application | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = applications.findIndex((app) => app.id === applicationId)
      if (index >= 0) {
        applications[index] = {
          ...applications[index],
          status,
          notes: notes || applications[index].notes,
        }
        resolve(applications[index])
      } else {
        resolve(null)
      }
    }, 500)
  })
}

