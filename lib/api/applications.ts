import { supabase } from '@/lib/supabase/client'
import { Application, Job, Profile } from '@/lib/types'

export async function createApplication(
  jobId: string,
  userId: string,
  resumeUrl: string,
  coverLetter?: string
): Promise<Application | null> {
  try {
    const { data, error } = await supabase
      .from('applications')
      .insert({
        job_id: jobId,
        user_id: userId,
        resume_url: resumeUrl,
        cover_letter: coverLetter || null,
        status: 'applied',
      })
      .select()
      .single()

    if (error || !data) {
      return null
    }

    return {
      id: data.id,
      job_id: data.job_id,
      user_id: data.user_id,
      resume_url: data.resume_url,
      cover_letter: data.cover_letter || undefined,
      status: data.status,
      notes: data.notes || undefined,
      applied_at: data.applied_at,
    }
  } catch (error) {
    console.error('Create application error:', error)
    return null
  }
}

export async function getUserApplications(userId: string): Promise<Application[]> {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select(`
        *,
        jobs (
          id,
          company_id,
          title,
          description,
          responsibilities,
          skills,
          salary_min,
          salary_max,
          location,
          experience_level,
          job_type,
          employment_type,
          status,
          views,
          created_at,
          companies (
            id,
            name,
            logo,
            website,
            industry,
            size,
            description,
            headquarters,
            links,
            created_by_admin
          )
        )
      `)
      .eq('user_id', userId)
      .order('applied_at', { ascending: false })

    if (error || !data) {
      return []
    }

    return data.map((app: any) => ({
      id: app.id,
      job_id: app.job_id,
      job: app.jobs ? {
        id: app.jobs.id,
        company_id: app.jobs.company_id,
        company: app.jobs.companies ? {
          id: app.jobs.companies.id,
          name: app.jobs.companies.name,
          logo: app.jobs.companies.logo || undefined,
          website: app.jobs.companies.website || undefined,
          industry: app.jobs.companies.industry || undefined,
          size: app.jobs.companies.size || undefined,
          description: app.jobs.companies.description || undefined,
          headquarters: app.jobs.companies.headquarters || undefined,
          links: app.jobs.companies.links || {},
          created_by_admin: app.jobs.companies.created_by_admin,
        } : undefined,
        title: app.jobs.title,
        description: app.jobs.description,
        responsibilities: app.jobs.responsibilities || [],
        skills: app.jobs.skills || [],
        salary_min: app.jobs.salary_min || undefined,
        salary_max: app.jobs.salary_max || undefined,
        location: app.jobs.location,
        experience_level: app.jobs.experience_level,
        job_type: app.jobs.job_type,
        employment_type: app.jobs.employment_type,
        status: app.jobs.status,
        views: app.jobs.views || 0,
        created_at: app.jobs.created_at,
      } : undefined,
      user_id: app.user_id,
      resume_url: app.resume_url,
      cover_letter: app.cover_letter || undefined,
      status: app.status,
      notes: app.notes || undefined,
      applied_at: app.applied_at,
    }))
  } catch (error) {
    console.error('Get user applications error:', error)
    return []
  }
}

export async function getJobApplications(jobId: string): Promise<Application[]> {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select(`
        *,
        profiles (
          user_id,
          name,
          bio,
          mobile,
          photo,
          skills,
          experience,
          education,
          projects,
          resume_url,
          links,
          preferred_roles,
          preferred_locations
        )
      `)
      .eq('job_id', jobId)
      .order('applied_at', { ascending: false })

    if (error || !data) {
      return []
    }

    return data.map((app: any) => ({
      id: app.id,
      job_id: app.job_id,
      user_id: app.user_id,
      user: app.profiles ? {
        user_id: app.profiles.user_id,
        name: app.profiles.name,
        bio: app.profiles.bio || undefined,
        mobile: app.profiles.mobile || undefined,
        photo: app.profiles.photo || undefined,
        skills: app.profiles.skills || [],
        experience: app.profiles.experience || [],
        education: app.profiles.education || [],
        projects: app.profiles.projects || [],
        resume_url: app.profiles.resume_url || undefined,
        links: app.profiles.links || {},
        preferred_roles: app.profiles.preferred_roles || [],
        preferred_locations: app.profiles.preferred_locations || [],
      } : undefined,
      resume_url: app.resume_url,
      cover_letter: app.cover_letter || undefined,
      status: app.status,
      notes: app.notes || undefined,
      applied_at: app.applied_at,
    }))
  } catch (error) {
    console.error('Get job applications error:', error)
    return []
  }
}

export async function getCompanyApplications(companyId: string): Promise<Application[]> {
  try {
    // First get all jobs for this company
    const { data: jobsData, error: jobsError } = await supabase
      .from('jobs')
      .select('id')
      .eq('company_id', companyId)

    if (jobsError || !jobsData) {
      return []
    }

    const jobIds = jobsData.map(job => job.id)

    if (jobIds.length === 0) {
      return []
    }

    // Get applications for these jobs
    const { data, error } = await supabase
      .from('applications')
      .select(`
        *,
        jobs (
          id,
          company_id,
          title,
          description,
          responsibilities,
          skills,
          salary_min,
          salary_max,
          location,
          experience_level,
          job_type,
          employment_type,
          status,
          views,
          created_at
        ),
        profiles (
          user_id,
          name,
          bio,
          mobile,
          photo,
          skills,
          experience,
          education,
          projects,
          resume_url,
          links,
          preferred_roles,
          preferred_locations
        )
      `)
      .in('job_id', jobIds)
      .order('applied_at', { ascending: false })

    if (error || !data) {
      return []
    }

    return data.map((app: any) => ({
      id: app.id,
      job_id: app.job_id,
      job: app.jobs ? {
        id: app.jobs.id,
        company_id: app.jobs.company_id,
        title: app.jobs.title,
        description: app.jobs.description,
        responsibilities: app.jobs.responsibilities || [],
        skills: app.jobs.skills || [],
        salary_min: app.jobs.salary_min || undefined,
        salary_max: app.jobs.salary_max || undefined,
        location: app.jobs.location,
        experience_level: app.jobs.experience_level,
        job_type: app.jobs.job_type,
        employment_type: app.jobs.employment_type,
        status: app.jobs.status,
        views: app.jobs.views || 0,
        created_at: app.jobs.created_at,
      } : undefined,
      user_id: app.user_id,
      user: app.profiles ? {
        user_id: app.profiles.user_id,
        name: app.profiles.name,
        bio: app.profiles.bio || undefined,
        mobile: app.profiles.mobile || undefined,
        photo: app.profiles.photo || undefined,
        skills: app.profiles.skills || [],
        experience: app.profiles.experience || [],
        education: app.profiles.education || [],
        projects: app.profiles.projects || [],
        resume_url: app.profiles.resume_url || undefined,
        links: app.profiles.links || {},
        preferred_roles: app.profiles.preferred_roles || [],
        preferred_locations: app.profiles.preferred_locations || [],
      } : undefined,
      resume_url: app.resume_url,
      cover_letter: app.cover_letter || undefined,
      status: app.status,
      notes: app.notes || undefined,
      applied_at: app.applied_at,
    }))
  } catch (error) {
    console.error('Get company applications error:', error)
    return []
  }
}

export async function updateApplicationStatus(
  applicationId: string,
  status: Application['status'],
  notes?: string
): Promise<Application | null> {
  try {
    const updateData: any = {
      status,
    }

    if (notes !== undefined) {
      updateData.notes = notes
    }

    const { data, error } = await supabase
      .from('applications')
      .update(updateData)
      .eq('id', applicationId)
      .select()
      .single()

    if (error || !data) {
      return null
    }

    return {
      id: data.id,
      job_id: data.job_id,
      user_id: data.user_id,
      resume_url: data.resume_url,
      cover_letter: data.cover_letter || undefined,
      status: data.status,
      notes: data.notes || undefined,
      applied_at: data.applied_at,
    }
  } catch (error) {
    console.error('Update application status error:', error)
    return null
  }
}

