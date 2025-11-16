import { supabase } from '@/lib/supabase/client'
import { Profile } from '@/lib/types'

export async function getProfile(userId: string): Promise<Profile | null> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error || !data) {
      return null
    }

    return {
      user_id: data.user_id,
      name: data.name,
      bio: data.bio || undefined,
      mobile: data.mobile || undefined,
      photo: data.photo || undefined,
      skills: data.skills || [],
      experience: (data.experience as any) || [],
      education: (data.education as any) || [],
      projects: (data.projects as any) || [],
      resume_url: data.resume_url || undefined,
      links: (data.links as any) || {},
      preferred_roles: data.preferred_roles || [],
      preferred_locations: data.preferred_locations || [],
    }
  } catch (error) {
    console.error('Get profile error:', error)
    return null
  }
}

export async function updateProfile(
  userId: string,
  data: Partial<Profile>
): Promise<Profile | null> {
  try {
    const updateData: any = {
      name: data.name,
      bio: data.bio,
      mobile: data.mobile,
      photo: data.photo,
      skills: data.skills,
      experience: data.experience,
      education: data.education,
      projects: data.projects,
      resume_url: data.resume_url,
      links: data.links,
      preferred_roles: data.preferred_roles,
      preferred_locations: data.preferred_locations,
    }

    // Remove undefined values
    Object.keys(updateData).forEach(key => {
      if (updateData[key] === undefined) {
        delete updateData[key]
      }
    })

    const { data: updatedData, error } = await supabase
      .from('profiles')
      .update(updateData)
      .eq('user_id', userId)
      .select()
      .single()

    if (error || !updatedData) {
      return null
    }

    return {
      user_id: updatedData.user_id,
      name: updatedData.name,
      bio: updatedData.bio || undefined,
      mobile: updatedData.mobile || undefined,
      photo: updatedData.photo || undefined,
      skills: updatedData.skills || [],
      experience: (updatedData.experience as any) || [],
      education: (updatedData.education as any) || [],
      projects: (updatedData.projects as any) || [],
      resume_url: updatedData.resume_url || undefined,
      links: (updatedData.links as any) || {},
      preferred_roles: updatedData.preferred_roles || [],
      preferred_locations: updatedData.preferred_locations || [],
    }
  } catch (error) {
    console.error('Update profile error:', error)
    return null
  }
}

export async function createProfile(
  userId: string,
  data: Partial<Profile>
): Promise<Profile | null> {
  try {
    const insertData = {
      user_id: userId,
      name: data.name || '',
      bio: data.bio,
      mobile: data.mobile,
      photo: data.photo,
      skills: data.skills || [],
      experience: data.experience || [],
      education: data.education || [],
      projects: data.projects || [],
      resume_url: data.resume_url,
      links: data.links || {},
      preferred_roles: data.preferred_roles || [],
      preferred_locations: data.preferred_locations || [],
    }

    const { data: createdData, error } = await supabase
      .from('profiles')
      .insert(insertData)
      .select()
      .single()

    if (error || !createdData) {
      return null
    }

    return {
      user_id: createdData.user_id,
      name: createdData.name,
      bio: createdData.bio || undefined,
      mobile: createdData.mobile || undefined,
      photo: createdData.photo || undefined,
      skills: createdData.skills || [],
      experience: (createdData.experience as any) || [],
      education: (createdData.education as any) || [],
      projects: (createdData.projects as any) || [],
      resume_url: createdData.resume_url || undefined,
      links: (createdData.links as any) || {},
      preferred_roles: createdData.preferred_roles || [],
      preferred_locations: createdData.preferred_locations || [],
    }
  } catch (error) {
    console.error('Create profile error:', error)
    return null
  }
}

