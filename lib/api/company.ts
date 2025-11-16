import { supabase } from '@/lib/supabase/client'
import { Company } from '@/lib/types'

export async function getCompany(companyId: string): Promise<Company | null> {
  try {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .eq('id', companyId)
      .single()

    if (error || !data) {
      return null
    }

    return {
      id: data.id,
      name: data.name,
      logo: data.logo || undefined,
      website: data.website || undefined,
      industry: data.industry || undefined,
      size: data.size || undefined,
      description: data.description || undefined,
      headquarters: data.headquarters || undefined,
      links: (data.links as any) || {},
      created_by_admin: data.created_by_admin,
    }
  } catch (error) {
    console.error('Get company error:', error)
    return null
  }
}

export async function getCompanyByUserId(userId: string): Promise<Company | null> {
  try {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error || !data) {
      return null
    }

    return {
      id: data.id,
      name: data.name,
      logo: data.logo || undefined,
      website: data.website || undefined,
      industry: data.industry || undefined,
      size: data.size || undefined,
      description: data.description || undefined,
      headquarters: data.headquarters || undefined,
      links: (data.links as any) || {},
      created_by_admin: data.created_by_admin,
    }
  } catch (error) {
    console.error('Get company by user ID error:', error)
    return null
  }
}

export async function updateCompany(
  companyId: string,
  data: Partial<Company>
): Promise<Company | null> {
  try {
    const updateData: any = {
      name: data.name,
      logo: data.logo,
      website: data.website,
      industry: data.industry,
      size: data.size,
      description: data.description,
      headquarters: data.headquarters,
      links: data.links,
      created_by_admin: data.created_by_admin,
    }

    // Remove undefined values
    Object.keys(updateData).forEach(key => {
      if (updateData[key] === undefined) {
        delete updateData[key]
      }
    })

    const { data: updatedData, error } = await supabase
      .from('companies')
      .update(updateData)
      .eq('id', companyId)
      .select()
      .single()

    if (error || !updatedData) {
      return null
    }

    return {
      id: updatedData.id,
      name: updatedData.name,
      logo: updatedData.logo || undefined,
      website: updatedData.website || undefined,
      industry: updatedData.industry || undefined,
      size: updatedData.size || undefined,
      description: updatedData.description || undefined,
      headquarters: updatedData.headquarters || undefined,
      links: (updatedData.links as any) || {},
      created_by_admin: updatedData.created_by_admin,
    }
  } catch (error) {
    console.error('Update company error:', error)
    return null
  }
}

export async function createCompany(data: {
  userId: string
  name: string
  industry?: string
  size?: string
  created_by_admin: boolean
}): Promise<Company | null> {
  try {
    const insertData = {
      user_id: data.userId,
      name: data.name,
      industry: data.industry || null,
      size: data.size || null,
      description: null,
      headquarters: null,
      links: {},
      created_by_admin: data.created_by_admin,
    }

    const { data: createdData, error } = await supabase
      .from('companies')
      .insert(insertData)
      .select()
      .single()

    if (error || !createdData) {
      return null
    }

    return {
      id: createdData.id,
      name: createdData.name,
      logo: createdData.logo || undefined,
      website: createdData.website || undefined,
      industry: createdData.industry || undefined,
      size: createdData.size || undefined,
      description: createdData.description || undefined,
      headquarters: createdData.headquarters || undefined,
      links: (createdData.links as any) || {},
      created_by_admin: createdData.created_by_admin,
    }
  } catch (error) {
    console.error('Create company error:', error)
    return null
  }
}

