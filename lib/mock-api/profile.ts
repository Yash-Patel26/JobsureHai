import { Profile } from '@/lib/types'
import { mockProfiles } from '@/lib/mock-data/profiles'

// Initialize profiles - alex@example.com gets the full profile
let profiles = [...mockProfiles]

// Map user IDs to ensure alex@example.com (user-1) gets the full profile
const USER_PROFILE_MAP: Record<string, string> = {
  'user-1': 'user-1', // alex@example.com -> full profile
}

export async function mockGetProfile(userId: string): Promise<Profile | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Check if user has a mapped profile, otherwise find by user_id
      const mappedUserId = USER_PROFILE_MAP[userId] || userId
      const profile = profiles.find((p) => p.user_id === mappedUserId)
      resolve(profile || null)
    }, 500)
  })
}

export async function mockUpdateProfile(
  userId: string,
  data: Partial<Profile>
): Promise<Profile> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = profiles.findIndex((p) => p.user_id === userId)
      if (index >= 0) {
        profiles[index] = { ...profiles[index], ...data }
        resolve(profiles[index])
      } else {
        const newProfile: Profile = {
          user_id: userId,
          name: data.name || '',
          skills: data.skills || [],
          experience: data.experience || [],
          education: data.education || [],
          projects: data.projects || [],
          links: data.links || {},
          ...data,
        }
        profiles.push(newProfile)
        resolve(newProfile)
      }
    }, 800)
  })
}

export async function mockCreateProfile(
  userId: string,
  data: Partial<Profile>
): Promise<Profile> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newProfile: Profile = {
        user_id: userId,
        name: data.name || '',
        skills: data.skills || [],
        experience: data.experience || [],
        education: data.education || [],
        projects: data.projects || [],
        links: data.links || {},
        ...data,
      }
      profiles.push(newProfile)
      resolve(newProfile)
    }, 800)
  })
}

