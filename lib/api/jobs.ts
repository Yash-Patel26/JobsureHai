import { supabase } from '@/lib/supabase/client'
import { Job, JobFilters, Company } from '@/lib/types'

export async function getJobs(filters?: JobFilters): Promise<Job[]> {
  try {
    let query = supabase
      .from('jobs')
      .select(`
        *,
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
      `)
      .in('status', ['active', 'published'])

    // Apply filters
    if (filters) {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        query = query.or(`title.ilike.%${searchLower}%,description.ilike.%${searchLower}%`)
      }

      if (filters.skills && filters.skills.length > 0) {
        // Filter jobs that contain any of the specified skills
        query = query.or(filters.skills.map(skill => `skills.cs.{${skill}}`).join(','))
      }

      if (filters.experience_level && filters.experience_level.length > 0) {
        query = query.in('experience_level', filters.experience_level)
      }

      if (filters.location && filters.location.length > 0) {
        // Use OR for multiple locations
        const locationConditions = filters.location.map(loc => `location.ilike.%${loc}%`).join(',')
        if (locationConditions) {
          query = query.or(locationConditions)
        }
      }

      if (filters.salary_min) {
        query = query.gte('salary_max', filters.salary_min)
      }

      if (filters.salary_max) {
        query = query.lte('salary_min', filters.salary_max)
      }

      if (filters.job_type && filters.job_type.length > 0) {
        query = query.in('job_type', filters.job_type)
      }

      if (filters.company && filters.company.length > 0) {
        query = query.in('company_id', filters.company)
      }
    }

    const { data, error } = await query.order('created_at', { ascending: false })

    if (error || !data) {
      return []
    }

    return data.map((job: any) => ({
      id: job.id,
      company_id: job.company_id,
      company: job.companies ? {
        id: job.companies.id,
        name: job.companies.name,
        logo: job.companies.logo || undefined,
        website: job.companies.website || undefined,
        industry: job.companies.industry || undefined,
        size: job.companies.size || undefined,
        description: job.companies.description || undefined,
        headquarters: job.companies.headquarters || undefined,
        links: job.companies.links || {},
        created_by_admin: job.companies.created_by_admin,
      } : undefined,
      title: job.title,
      description: job.description,
      responsibilities: job.responsibilities || [],
      skills: job.skills || [],
      salary_min: job.salary_min || undefined,
      salary_max: job.salary_max || undefined,
      location: job.location,
      experience_level: job.experience_level,
      job_type: job.job_type,
      employment_type: job.employment_type,
      status: job.status,
      views: job.views || 0,
      created_at: job.created_at,
    }))
  } catch (error) {
    console.error('Get jobs error:', error)
    return []
  }
}

export async function getJob(jobId: string): Promise<Job | null> {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .select(`
        *,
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
      `)
      .eq('id', jobId)
      .single()

    if (error || !data) {
      return null
    }

    return {
      id: data.id,
      company_id: data.company_id,
      company: data.companies ? {
        id: data.companies.id,
        name: data.companies.name,
        logo: data.companies.logo || undefined,
        website: data.companies.website || undefined,
        industry: data.companies.industry || undefined,
        size: data.companies.size || undefined,
        description: data.companies.description || undefined,
        headquarters: data.companies.headquarters || undefined,
        links: data.companies.links || {},
        created_by_admin: data.companies.created_by_admin,
      } : undefined,
      title: data.title,
      description: data.description,
      responsibilities: data.responsibilities || [],
      skills: data.skills || [],
      salary_min: data.salary_min || undefined,
      salary_max: data.salary_max || undefined,
      location: data.location,
      experience_level: data.experience_level,
      job_type: data.job_type,
      employment_type: data.employment_type,
      status: data.status,
      views: data.views || 0,
      created_at: data.created_at,
    }
  } catch (error) {
    console.error('Get job error:', error)
    return null
  }
}

export async function createJob(
  companyId: string,
  jobData: Omit<Job, 'id' | 'company_id' | 'created_at' | 'views'>
): Promise<Job | null> {
  try {
    const insertData = {
      company_id: companyId,
      title: jobData.title,
      description: jobData.description,
      responsibilities: jobData.responsibilities || [],
      skills: jobData.skills || [],
      salary_min: jobData.salary_min || null,
      salary_max: jobData.salary_max || null,
      location: jobData.location,
      experience_level: jobData.experience_level,
      job_type: jobData.job_type,
      employment_type: jobData.employment_type,
      status: jobData.status || 'draft',
    }

    const { data, error } = await supabase
      .from('jobs')
      .insert(insertData)
      .select(`
        *,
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
      `)
      .single()

    if (error || !data) {
      return null
    }

    return {
      id: data.id,
      company_id: data.company_id,
      company: data.companies ? {
        id: data.companies.id,
        name: data.companies.name,
        logo: data.companies.logo || undefined,
        website: data.companies.website || undefined,
        industry: data.companies.industry || undefined,
        size: data.companies.size || undefined,
        description: data.companies.description || undefined,
        headquarters: data.companies.headquarters || undefined,
        links: data.companies.links || {},
        created_by_admin: data.companies.created_by_admin,
      } : undefined,
      title: data.title,
      description: data.description,
      responsibilities: data.responsibilities || [],
      skills: data.skills || [],
      salary_min: data.salary_min || undefined,
      salary_max: data.salary_max || undefined,
      location: data.location,
      experience_level: data.experience_level,
      job_type: data.job_type,
      employment_type: data.employment_type,
      status: data.status,
      views: data.views || 0,
      created_at: data.created_at,
    }
  } catch (error) {
    console.error('Create job error:', error)
    return null
  }
}

export async function updateJob(
  jobId: string,
  jobData: Partial<Job>
): Promise<Job | null> {
  try {
    const updateData: any = {
      title: jobData.title,
      description: jobData.description,
      responsibilities: jobData.responsibilities,
      skills: jobData.skills,
      salary_min: jobData.salary_min,
      salary_max: jobData.salary_max,
      location: jobData.location,
      experience_level: jobData.experience_level,
      job_type: jobData.job_type,
      employment_type: jobData.employment_type,
      status: jobData.status,
      views: jobData.views,
    }

    // Remove undefined values
    Object.keys(updateData).forEach(key => {
      if (updateData[key] === undefined) {
        delete updateData[key]
      }
    })

    const { data, error } = await supabase
      .from('jobs')
      .update(updateData)
      .eq('id', jobId)
      .select(`
        *,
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
      `)
      .single()

    if (error || !data) {
      return null
    }

    return {
      id: data.id,
      company_id: data.company_id,
      company: data.companies ? {
        id: data.companies.id,
        name: data.companies.name,
        logo: data.companies.logo || undefined,
        website: data.companies.website || undefined,
        industry: data.companies.industry || undefined,
        size: data.companies.size || undefined,
        description: data.companies.description || undefined,
        headquarters: data.companies.headquarters || undefined,
        links: data.companies.links || {},
        created_by_admin: data.companies.created_by_admin,
      } : undefined,
      title: data.title,
      description: data.description,
      responsibilities: data.responsibilities || [],
      skills: data.skills || [],
      salary_min: data.salary_min || undefined,
      salary_max: data.salary_max || undefined,
      location: data.location,
      experience_level: data.experience_level,
      job_type: data.job_type,
      employment_type: data.employment_type,
      status: data.status,
      views: data.views || 0,
      created_at: data.created_at,
    }
  } catch (error) {
    console.error('Update job error:', error)
    return null
  }
}

export async function deleteJob(jobId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('jobs')
      .delete()
      .eq('id', jobId)

    return !error
  } catch (error) {
    console.error('Delete job error:', error)
    return false
  }
}

export async function getCompanyJobs(companyId: string): Promise<Job[]> {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .select(`
        *,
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
      `)
      .eq('company_id', companyId)
      .order('created_at', { ascending: false })

    if (error || !data) {
      return []
    }

    return data.map((job: any) => ({
      id: job.id,
      company_id: job.company_id,
      company: job.companies ? {
        id: job.companies.id,
        name: job.companies.name,
        logo: job.companies.logo || undefined,
        website: job.companies.website || undefined,
        industry: job.companies.industry || undefined,
        size: job.companies.size || undefined,
        description: job.companies.description || undefined,
        headquarters: job.companies.headquarters || undefined,
        links: job.companies.links || {},
        created_by_admin: job.companies.created_by_admin,
      } : undefined,
      title: job.title,
      description: job.description,
      responsibilities: job.responsibilities || [],
      skills: job.skills || [],
      salary_min: job.salary_min || undefined,
      salary_max: job.salary_max || undefined,
      location: job.location,
      experience_level: job.experience_level,
      job_type: job.job_type,
      employment_type: job.employment_type,
      status: job.status,
      views: job.views || 0,
      created_at: job.created_at,
    }))
  } catch (error) {
    console.error('Get company jobs error:', error)
    return []
  }
}

