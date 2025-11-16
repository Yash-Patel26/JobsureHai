'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, Copy, Check } from 'lucide-react'
import { DUMMY_CREDENTIALS } from '@/lib/mock-api/auth'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'jobseeker' | 'company'>('jobseeker')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)
  const { login } = useAuth()
  const router = useRouter()

  const handleCredentialClick = (credEmail: string, credPassword: string) => {
    setEmail(credEmail)
    setPassword(credPassword)
    setError('')
  }

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const success = await login(email, password)
      
      if (success) {
        // Check user role and redirect accordingly
        const token = localStorage.getItem('auth_token')
        if (token) {
          const { mockGetCurrentUser } = await import('@/lib/mock-api/auth')
          const user = await mockGetCurrentUser(token)
          if (user && user.role === 'company') {
            router.push('/portal/dashboard')
          } else {
            router.push('/profile')
          }
        }
      } else {
        setError('Invalid email or password. Please check the credentials below.')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[calc(100vh-200px)]">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-blue-100/30 -z-10"></div>
      <Card className="w-full max-w-md shadow-blue-lg border-blue-200/50">
        <CardHeader>
          <CardTitle className="text-2xl bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Log In</CardTitle>
          <CardDescription>Enter your credentials to access your account</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role">I am a</Label>
              <Select value={role} onValueChange={(value: 'jobseeker' | 'company') => setRole(value)}>
                <SelectTrigger id="role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="jobseeker">Job Seeker</SelectItem>
                  <SelectItem value="company">Company</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            {/* Demo Credentials */}
            <div className="space-y-3 pt-2 border-t">
              <Label className="text-sm font-semibold">Demo Credentials ({role === 'jobseeker' ? 'Job Seekers' : 'Companies'}):</Label>
              <div className="space-y-2">
                {(role === 'jobseeker' ? DUMMY_CREDENTIALS.jobseekers : DUMMY_CREDENTIALS.companies).map((cred, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border bg-gradient-to-r from-blue-50/50 to-indigo-50/30 border-blue-200/50 hover:border-blue-400/50 transition-colors cursor-pointer"
                    onClick={() => handleCredentialClick(cred.email, cred.password)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-xs font-medium text-muted-foreground mb-1">{cred.name}</p>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-mono">{cred.email}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-4 w-4"
                            onClick={(e) => {
                              e.stopPropagation()
                              copyToClipboard(cred.email, `email-${idx}`)
                            }}
                          >
                            {copied === `email-${idx}` ? (
                              <Check className="h-3 w-3 text-green-600" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        </div>
                        <div className="flex items-center gap-2 text-xs mt-1">
                          <span className="font-mono">Password: {cred.password}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-4 w-4"
                            onClick={(e) => {
                              e.stopPropagation()
                              copyToClipboard(cred.password, `pass-${idx}`)
                            }}
                          >
                            {copied === `pass-${idx}` ? (
                              <Check className="h-3 w-3 text-green-600" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCredentialClick(cred.email, cred.password)
                        }}
                      >
                        Use
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Click on any credential card or use the "Use" button to auto-fill the form
              </p>
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Log In
            </Button>
            <div className="text-center text-sm">
              <Link href="/auth/forgot-password" className="text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="text-center text-sm">
              Don't have an account?{' '}
              <Link href="/auth/signup" className="text-primary hover:underline">
                Sign up
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}

