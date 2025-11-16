export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      applications: {
        Row: {
          applied_at: string | null
          cover_letter: string | null
          id: string
          job_id: string
          notes: string | null
          resume_url: string
          status: Database["public"]["Enums"]["application_status"] | null
          user_id: string
        }
        Insert: {
          applied_at?: string | null
          cover_letter?: string | null
          id?: string
          job_id: string
          notes?: string | null
          resume_url: string
          status?: Database["public"]["Enums"]["application_status"] | null
          user_id: string
        }
        Update: {
          applied_at?: string | null
          cover_letter?: string | null
          id?: string
          job_id?: string
          notes?: string | null
          resume_url?: string
          status?: Database["public"]["Enums"]["application_status"] | null
          user_id?: string
        }
      }
      companies: {
        Row: {
          created_by_admin: boolean | null
          description: string | null
          headquarters: string | null
          id: string
          industry: string | null
          links: Json | null
          logo: string | null
          name: string
          size: string | null
          user_id: string
          website: string | null
        }
        Insert: {
          created_by_admin?: boolean | null
          description?: string | null
          headquarters?: string | null
          id?: string
          industry?: string | null
          links?: Json | null
          logo?: string | null
          name: string
          size?: string | null
          user_id: string
          website?: string | null
        }
        Update: {
          created_by_admin?: boolean | null
          description?: string | null
          headquarters?: string | null
          id?: string
          industry?: string | null
          links?: Json | null
          logo?: string | null
          name?: string
          size?: string | null
          user_id?: string
          website?: string | null
        }
      }
      jobs: {
        Row: {
          company_id: string
          created_at: string | null
          description: string
          employment_type: Database["public"]["Enums"]["employment_type"]
          experience_level: string
          id: string
          job_type: Database["public"]["Enums"]["job_type"]
          location: string
          responsibilities: string[] | null
          salary_max: number | null
          salary_min: number | null
          skills: string[] | null
          status: Database["public"]["Enums"]["job_status"] | null
          title: string
          views: number | null
        }
        Insert: {
          company_id: string
          created_at?: string | null
          description: string
          employment_type: Database["public"]["Enums"]["employment_type"]
          experience_level: string
          id?: string
          job_type: Database["public"]["Enums"]["job_type"]
          location: string
          responsibilities?: string[] | null
          salary_max?: number | null
          salary_min?: number | null
          skills?: string[] | null
          status?: Database["public"]["Enums"]["job_status"] | null
          title: string
          views?: number | null
        }
        Update: {
          company_id?: string
          created_at?: string | null
          description?: string
          employment_type?: Database["public"]["Enums"]["employment_type"]
          experience_level?: string
          id?: string
          job_type?: Database["public"]["Enums"]["job_type"]
          location?: string
          responsibilities?: string[] | null
          salary_max?: number | null
          salary_min?: number | null
          skills?: string[] | null
          status?: Database["public"]["Enums"]["job_status"] | null
          title?: string
          views?: number | null
        }
      }
      profiles: {
        Row: {
          bio: string | null
          education: Json | null
          experience: Json | null
          links: Json | null
          mobile: string | null
          name: string
          photo: string | null
          preferred_locations: string[] | null
          preferred_roles: string[] | null
          projects: Json | null
          resume_url: string | null
          skills: string[] | null
          user_id: string
        }
        Insert: {
          bio?: string | null
          education?: Json | null
          experience?: Json | null
          links?: Json | null
          mobile?: string | null
          name: string
          photo?: string | null
          preferred_locations?: string[] | null
          preferred_roles?: string[] | null
          projects?: Json | null
          resume_url?: string | null
          skills?: string[] | null
          user_id: string
        }
        Update: {
          bio?: string | null
          education?: Json | null
          experience?: Json | null
          links?: Json | null
          mobile?: string | null
          name?: string
          photo?: string | null
          preferred_locations?: string[] | null
          preferred_roles?: string[] | null
          projects?: Json | null
          resume_url?: string | null
          skills?: string[] | null
          user_id?: string
        }
      }
      resumes: {
        Row: {
          id: string
          name: string
          uploaded_at: string | null
          url: string
          user_id: string
        }
        Insert: {
          id?: string
          name: string
          uploaded_at?: string | null
          url: string
          user_id: string
        }
        Update: {
          id?: string
          name?: string
          uploaded_at?: string | null
          url?: string
          user_id?: string
        }
      }
      users: {
        Row: {
          created_at: string | null
          email: string
          id: string
          role: Database["public"]["Enums"]["user_role"]
        }
        Insert: {
          created_at?: string | null
          email: string
          id: string
          role: Database["public"]["Enums"]["user_role"]
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      application_status:
        | "submitted"
        | "shortlisted"
        | "interview"
        | "rejected"
        | "withdrawn"
        | "applied"
        | "viewed"
      employment_type: "full-time" | "part-time" | "internship"
      job_status: "draft" | "published" | "closed" | "active"
      job_type: "full_time" | "part_time" | "internship" | "contract"
      user_role: "job_seeker" | "employer" | "admin" | "jobseeker" | "company"
    }
  }
}
