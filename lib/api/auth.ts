import { supabase } from '@/lib/supabase/client'
import { User, UserRole } from '@/lib/types'
import { Database } from '@/lib/supabase/types'

type UserRow = Database['public']['Tables']['users']['Row']
type UserInsert = Database['public']['Tables']['users']['Insert']

export async function login(
  email: string,
  password: string
): Promise<{ user: User; token: string } | null> {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error || !data.user) {
      return null
    }

    // Get user role from users table (created automatically by trigger on signup)
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', data.user.id)
      .single()

    // If user doesn't exist in users table, the trigger might not have run yet
    // This can happen if user was created before the trigger was set up
    // Try retrying a few times before giving up
    if (userError || !userData) {
      // Retry logic for trigger delay
      let retries = 3
      let finalUserData: UserRow | null = null
      
      while (retries > 0 && !finalUserData) {
        await new Promise(resolve => setTimeout(resolve, 300))
        const { data: retryData, error: retryError } = await supabase
          .from('users')
          .select('*')
          .eq('id', data.user.id)
          .single()
        
        if (!retryError && retryData) {
          finalUserData = retryData as UserRow
          break
        }
        retries--
      }

      if (!finalUserData) {
        console.error('User not found in users table after retries:', userError)
        return null
      }

      const user: User = {
        id: finalUserData.id,
        email: finalUserData.email,
        role: finalUserData.role as UserRole,
        created_at: finalUserData.created_at || new Date().toISOString(),
      }

      return {
        user,
        token: data.session?.access_token || '',
      }
    }

    const user: User = {
      id: (userData as UserRow).id,
      email: (userData as UserRow).email,
      role: (userData as UserRow).role as UserRole,
      created_at: (userData as UserRow).created_at || new Date().toISOString(),
    }

    return {
      user,
      token: data.session?.access_token || '',
    }
  } catch (error) {
    console.error('Login error:', error)
    return null
  }
}

export async function signup(
  email: string,
  password: string,
  name: string
): Promise<{ user: User; token: string } | null> {
  try {
    // Sign up with Supabase Auth - role will be set via metadata
    // The trigger will automatically create the user in public.users table
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: 'jobseeker',
          name: name,
        },
      },
    })

    if (authError || !authData.user) {
      return null
    }

    // Wait for the trigger to create the user record with retry logic
    let retries = 5
    let userData: UserRow | null = null
    let userError: any = null

    while (retries > 0 && !userData) {
      await new Promise(resolve => setTimeout(resolve, 300))
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', authData.user.id)
        .single()
      
      if (!error && data) {
        userData = data as UserRow
        break
      }
      userError = error
      retries--
    }

    if (!userData) {
      console.error('User creation error after retries:', userError)
      return null
    }

    // Create profile
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        user_id: authData.user.id,
        name,
        skills: [],
        experience: [],
        education: [],
        projects: [],
        links: {},
        preferred_roles: [],
        preferred_locations: [],
      } as any)

    if (profileError) {
      console.error('Profile creation error:', profileError)
    }

    const user: User = {
      id: (userData as UserRow).id,
      email: (userData as UserRow).email,
      role: (userData as UserRow).role as UserRole,
      created_at: (userData as UserRow).created_at || new Date().toISOString(),
    }

    return {
      user,
      token: authData.session?.access_token || '',
    }
  } catch (error) {
    console.error('Signup error:', error)
    return null
  }
}

export async function companySignup(
  email: string,
  password: string,
  companyName: string,
  industry?: string,
  size?: string
): Promise<{ user: User; token: string } | null> {
  try {
    // Sign up with Supabase Auth - role will be set via metadata
    // The trigger will automatically create the user in public.users table
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: 'company',
          companyName: companyName,
        },
      },
    })

    if (authError || !authData.user) {
      return null
    }

    // Wait for the trigger to create the user record with retry logic
    let retries = 5
    let userData: UserRow | null = null
    let userError: any = null

    while (retries > 0 && !userData) {
      await new Promise(resolve => setTimeout(resolve, 300))
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', authData.user.id)
        .single()
      
      if (!error && data) {
        userData = data as UserRow
        break
      }
      userError = error
      retries--
    }

    if (!userData) {
      console.error('User creation error after retries:', userError)
      return null
    }

    // Create company
    const { createCompany } = await import('./company')
    const company = await createCompany({
      userId: authData.user.id,
      name: companyName,
      industry: industry || '',
      size: size || '',
      created_by_admin: false,
    })
    
    if (!company) {
      console.error('Company creation failed')
      return null
    }

    const user: User = {
      id: (userData as UserRow).id,
      email: (userData as UserRow).email,
      role: (userData as UserRow).role as UserRole,
      created_at: (userData as UserRow).created_at || new Date().toISOString(),
    }

    return {
      user,
      token: authData.session?.access_token || '',
    }
  } catch (error) {
    console.error('Company signup error:', error)
    return null
  }
}

export async function logout(): Promise<void> {
  try {
    await supabase.auth.signOut()
  } catch (error) {
    console.error('Logout error:', error)
  }
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const { data: { user: authUser }, error: authError } = await supabase.auth.getUser()

    if (authError || !authUser) {
      return null
    }

    // Get user role from users table (created automatically by trigger on signup)
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', authUser.id)
      .single()

    // If user doesn't exist in users table, the trigger might not have run yet
    // This can happen if user was created before the trigger was set up
    // Try retrying a few times before giving up
    if (userError || !userData) {
      // Retry logic for trigger delay
      let retries = 3
      let finalUserData: UserRow | null = null
      
      while (retries > 0 && !finalUserData) {
        await new Promise(resolve => setTimeout(resolve, 300))
        const { data: retryData, error: retryError } = await supabase
          .from('users')
          .select('*')
          .eq('id', authUser.id)
          .single()
        
        if (!retryError && retryData) {
          finalUserData = retryData
          break
        }
        retries--
      }

      if (!finalUserData) {
        console.error('User not found in users table after retries:', userError)
        return null
      }

      return {
        id: (finalUserData as UserRow).id,
        email: (finalUserData as UserRow).email,
        role: (finalUserData as UserRow).role as UserRole,
        created_at: (finalUserData as UserRow).created_at || new Date().toISOString(),
      }
    }

    return {
      id: (userData as UserRow).id,
      email: (userData as UserRow).email,
      role: (userData as UserRow).role as UserRole,
      created_at: (userData as UserRow).created_at || new Date().toISOString(),
    }
  } catch (error) {
    console.error('Get current user error:', error)
    return null
  }
}

export async function getUserById(userId: string): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (error || !data) {
      return null
    }

    return {
      id: (data as UserRow).id,
      email: (data as UserRow).email,
      role: (data as UserRow).role as UserRole,
      created_at: (data as UserRow).created_at || new Date().toISOString(),
    }
  } catch (error) {
    console.error('Get user by ID error:', error)
    return null
  }
}

// Keep for backward compatibility with login page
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

