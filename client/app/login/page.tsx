'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { toast } from 'react-hot-toast'
import { BookOpen } from 'lucide-react'

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
})

type LoginForm = z.infer<typeof loginSchema>

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data: LoginForm) => {
    try {
      setIsLoading(true)
      
      // For now, use hardcoded credentials until backend is ready
      const demoCredentials = [
        { email: 'admin@school.com', password: 'admin123', role: 'ADMIN' },
        { email: 'teacher@school.com', password: 'teacher123', role: 'TEACHER' },
        { email: 'student@school.com', password: 'student123', role: 'STUDENT' },
        { email: 'parent@school.com', password: 'parent123', role: 'PARENT' },
      ]

      const user = demoCredentials.find(
        cred => cred.email === data.email && cred.password === data.password
      )

      if (user) {
        // Store user data in localStorage (temporary)
        localStorage.setItem('user', JSON.stringify({
          email: user.email,
          role: user.role,
          name: user.role.charAt(0) + user.role.slice(1).toLowerCase() + ' User'
        }))
        
        toast.success(`Logged in as ${user.role}`)
        
        // Redirect based on role
        switch (user.role) {
          case 'ADMIN':
            router.push('/admin/dashboard')
            break
          case 'TEACHER':
            router.push('/teacher/dashboard')
            break
          case 'STUDENT':
            router.push('/student/dashboard')
            break
          case 'PARENT':
            router.push('/parent/dashboard')
            break
          default:
            router.push('/dashboard')
        }
      } else {
        toast.error('Invalid credentials. Use demo accounts from homepage.')
      }
    } catch (error) {
      toast.error('Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <BookOpen className="h-12 w-12 text-blue-600 mb-2" />
          <h1 className="text-2xl font-bold text-gray-900">Hassan's SMS</h1>
          <p className="text-gray-600">School Management System</p>
        </div>
        
        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Login</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="you@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Logging in...' : 'Login'}
                </Button>
              </form>
            </Form>
            <div className="mt-4 text-center text-sm">
              <Link href="/forgot-password" className="text-blue-600 hover:underline">
                Forgot password?
              </Link>
              <p className="mt-2">
                Don't have an account?{' '}
                <Link href="/register" className="text-blue-600 hover:underline">
                  Register
                </Link>
              </p>
            </div>
            <div className="mt-6 pt-6 border-t">
              <p className="text-sm text-gray-600 text-center mb-3">Quick Demo Login:</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Admin:</span>
                  <button
                    onClick={() => {
                      form.setValue('email', 'admin@school.com')
                      form.setValue('password', 'admin123')
                    }}
                    className="text-blue-600 hover:underline text-xs"
                  >
                    Fill Credentials
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Teacher:</span>
                  <button
                    onClick={() => {
                      form.setValue('email', 'teacher@school.com')
                      form.setValue('password', 'teacher123')
                    }}
                    className="text-blue-600 hover:underline text-xs"
                  >
                    Fill Credentials
                  </button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}