'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User } from '@/lib/types'
import { supabase } from '@/lib/supabase/client'
import { getCurrentUser, login, signup, companySignup, logout as apiLogout } from '@/lib/api/auth'
import { Session, AuthChangeEvent } from '@supabase/supabase-js'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, password: string, name: string) => Promise<boolean>
  companySignup: (email: string, password: string, companyName: string, industry?: string, size?: string) => Promise<boolean>
  logout: () => Promise<void>
  setUser: (user: User | null) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    const initAuth = async () => {
      const userData = await getCurrentUser()
      setUser(userData)
      setLoading(false)
    }

    initAuth()

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event: AuthChangeEvent, session: Session | null) => {
        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
          const userData = await getCurrentUser()
          setUser(userData)
        } else if (event === 'SIGNED_OUT') {
          setUser(null)
        }
        setLoading(false)
      }
    )

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const handleLogin = async (email: string, password: string): Promise<boolean> => {
    const result = await login(email, password)
    if (result) {
      setUser(result.user)
      return true
    }
    return false
  }

  const handleSignup = async (email: string, password: string, name: string): Promise<boolean> => {
    const result = await signup(email, password, name)
    if (result) {
      setUser(result.user)
      return true
    }
    return false
  }

  const handleCompanySignup = async (email: string, password: string, companyName: string, industry?: string, size?: string): Promise<boolean> => {
    const result = await companySignup(email, password, companyName, industry, size)
    if (result) {
      setUser(result.user)
      return true
    }
    return false
  }

  const handleLogout = async (): Promise<void> => {
    await apiLogout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login: handleLogin, signup: handleSignup, companySignup: handleCompanySignup, logout: handleLogout, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
