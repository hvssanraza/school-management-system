'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, BookOpen, Award, DollarSign, Calendar, FileText } from 'lucide-react'

interface User {
  email: string
  role: string
  name: string
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check if a user is logged in
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
      return
    }

    const parsed = JSON.parse(userData) as User

    // Only allow admin
    if (parsed.role !== 'ADMIN') {
      router.push('/login')
      return
    }

    setUser(parsed)
  }, [router])

  if (!user) return null

  const stats = [
    { title: 'Total Students', value: '1,250', icon: Users, color: 'text-blue-600', change: '+12%' },
    { title: 'Active Teachers', value: '85', icon: BookOpen, color: 'text-green-600', change: '+5%' },
    { title: 'Classes', value: '42', icon: Award, color: 'text-purple-600', change: '+3%' },
    { title: 'Monthly Revenue', value: '₹1,85,000', icon: DollarSign, color: 'text-orange-600', change: '+18%' },
  ]

  const quickActions = [
    { title: 'Add New Student', icon: Users, path: '/admin/students' },
    { title: 'Create Timetable', icon: Calendar, path: '/admin/timetable' },
    { title: 'Generate Reports', icon: FileText, path: '/admin/reports' },
    { title: 'Manage Fees', icon: DollarSign, path: '/admin/fees' },
  ]

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user.name}</p>
        </div>
        <Button
          onClick={() => {
            localStorage.removeItem('user')
            router.push('/login')
          }}
        >
          Logout
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex justify-between items-center pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-green-600">{stat.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {quickActions.map((action) => (
            <Button
              key={action.title}
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={() => router.push(action.path)}
            >
              <action.icon className="h-5 w-5 text-gray-500" />
              {action.title}
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
