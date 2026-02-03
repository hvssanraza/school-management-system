import Link from 'next/link';
import { BookOpen, Users, Award, BarChart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">Hassan's SMS</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/about">
              <Button variant="ghost">About</Button>
            </Link>
            <Link href="/contact">
              <Button variant="ghost">Contact</Button>
            </Link>
            <Link href="/login">
              <Button>Login</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Complete School Management{' '}
          <span className="text-blue-600">System</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Manage students, teachers, classes, attendance, grades, and fees in one platform.
          Built with Next.js 14, TypeScript, and PostgreSQL.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/login">
            <Button size="lg" className="gap-2">
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="#features">
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Everything You Need in One Platform
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className={`p-3 rounded-lg ${feature.bgColor} w-fit mb-4`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo Login Info */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-center mb-6">Try Demo Accounts</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {demoAccounts.map((account, index) => (
                <div key={index} className="border rounded-lg p-4 text-center">
                  <div className="font-semibold text-lg mb-2">{account.role}</div>
                  <div className="text-sm text-gray-600 mb-1">{account.email}</div>
                  <div className="text-sm font-mono bg-gray-100 p-2 rounded">
                    {account.password}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/login">
                <Button>Go to Login Page</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Backend Status */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Backend API Status</h2>
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-green-600 font-semibold">Backend Server is Ready</span>
            </div>
            <div className="space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-gray-600">API Endpoint:</span>
                <a href="http://localhost:5000/api/health" 
                   target="_blank" 
                   className="text-blue-600 hover:underline">
                  http://localhost:5000/api/health
                </a>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Frontend:</span>
                <span className="font-mono">http://localhost:3000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Database:</span>
                <span className="font-mono">PostgreSQL @ localhost:5432</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-8 w-8" />
                <span className="text-2xl font-bold">EduManage</span>
              </div>
              <p className="text-gray-400 mt-2">
                Professional School Management System
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400">
                © {new Date().getFullYear()} EduManage. All rights reserved.
              </p>
              <p className="text-gray-400 mt-2">
                Built with Next.js 14, TypeScript, and Express.js
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: Users,
    title: "Student Management",
    description: "Complete student profiles, attendance, and academic records.",
    color: "text-blue-600",
    bgColor: "bg-blue-100"
  },
  {
    icon: Award,
    title: "Academic Tracking",
    description: "Grades, assignments, exams, and performance analytics.",
    color: "text-green-600",
    bgColor: "bg-green-100"
  },
  {
    icon: BookOpen,
    title: "Class Management",
    description: "Timetable, subjects, teachers, and classroom resources.",
    color: "text-purple-600",
    bgColor: "bg-purple-100"
  },
  {
    icon: BarChart,
    title: "Reports & Analytics",
    description: "Detailed reports and insights for better decision making.",
    color: "text-orange-600",
    bgColor: "bg-orange-100"
  },
];

const demoAccounts = [
  { role: "Admin", email: "admin@school.com", password: "admin123" },
  { role: "Teacher", email: "teacher@school.com", password: "teacher123" },
  { role: "Student", email: "student@school.com", password: "student123" },
  { role: "Parent", email: "parent@school.com", password: "parent123" },
];