
import { Suspense } from 'react'
import { Header } from '@/components/layout/header'
import { DemoForm } from '@/components/demo/demo-form'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Demo - JobHunter Pro',
  description: 'Try JobHunter Pro demo - Experience intelligent job search automation with ATS scoring',
}

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Experience JobHunter Pro
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Try our intelligent job search system with real-time ATS scoring and 
              automated filtering across 30+ job platforms.
            </p>
          </div>
          <Suspense fallback={
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          }>
            <DemoForm />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
