import { supabase } from '@/lib/supabase/client'

export interface ResumeFile {
  id: string
  name: string
  url: string
  uploaded_at: string
}

const RESUME_BUCKET = 'resumes'

export async function uploadResume(
  file: File,
  userId: string
): Promise<ResumeFile | null> {
  try {
    // Generate unique file name
    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}/${Date.now()}.${fileExt}`
    const filePath = fileName

    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(RESUME_BUCKET)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (uploadError || !uploadData) {
      console.error('Upload error:', uploadError)
      return null
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(RESUME_BUCKET)
      .getPublicUrl(filePath)

    const resumeUrl = urlData.publicUrl

    // Save metadata to resumes table
    const { data: resumeData, error: resumeError } = await supabase
      .from('resumes')
      .insert({
        user_id: userId,
        name: file.name,
        url: resumeUrl,
      })
      .select()
      .single()

    if (resumeError || !resumeData) {
      // If metadata save fails, try to delete uploaded file
      await supabase.storage
        .from(RESUME_BUCKET)
        .remove([filePath])
        .catch(() => {})
      return null
    }

    return {
      id: resumeData.id,
      name: resumeData.name,
      url: resumeData.url,
      uploaded_at: resumeData.uploaded_at,
    }
  } catch (error) {
    console.error('Upload resume error:', error)
    return null
  }
}

export async function getResumes(userId: string): Promise<ResumeFile[]> {
  try {
    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('user_id', userId)
      .order('uploaded_at', { ascending: false })

    if (error || !data) {
      return []
    }

    return data.map((resume: ResumeFile) => ({
      id: resume.id,
      name: resume.name,
      url: resume.url,
      uploaded_at: resume.uploaded_at,
    }))
  } catch (error) {
    console.error('Get resumes error:', error)
    return []
  }
}

export async function deleteResume(resumeId: string): Promise<boolean> {
  try {
    // Get resume metadata to find file path
    const { data: resumeData, error: resumeError } = await supabase
      .from('resumes')
      .select('*')
      .eq('id', resumeId)
      .single()

    if (resumeError || !resumeData) {
      return false
    }

    // Extract file path from URL
    const url = new URL(resumeData.url)
    const pathParts = url.pathname.split('/')
    const filePath = pathParts.slice(pathParts.indexOf(RESUME_BUCKET) + 1).join('/')

    // Delete from storage
    const { error: storageError } = await supabase.storage
      .from(RESUME_BUCKET)
      .remove([filePath])

    if (storageError) {
      console.error('Storage delete error:', storageError)
    }

    // Delete metadata
    const { error: deleteError } = await supabase
      .from('resumes')
      .delete()
      .eq('id', resumeId)

    return !deleteError
  } catch (error) {
    console.error('Delete resume error:', error)
    return false
  }
}

export async function downloadResume(resumeId: string): Promise<string> {
  try {
    const { data, error } = await supabase
      .from('resumes')
      .select('url')
      .eq('id', resumeId)
      .single()

    if (error || !data) {
      return ''
    }

    return data.url
  } catch (error) {
    console.error('Download resume error:', error)
    return ''
  }
}

