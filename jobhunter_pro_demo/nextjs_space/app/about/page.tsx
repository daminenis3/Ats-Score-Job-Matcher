
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/landing/footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About - JobHunter Pro',
  description: 'Learn about JobHunter Pro - The story behind our intelligent job search automation system',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              About JobHunter Pro
            </h1>
            <p className="text-xl text-gray-600">
              Revolutionizing job search through intelligent automation
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                The Problem We Solve
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Job searching in today's market is overwhelming. With hundreds of job platforms, 
                inconsistent application requirements, and the challenge of optimizing for 
                Applicant Tracking Systems (ATS), job seekers spend countless hours on manual, 
                repetitive tasks instead of focusing on what matters - landing the right opportunity.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Our Solution
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                JobHunter Pro is an intelligent automation system that transforms job searching 
                from a manual process into a strategic, data-driven approach. Our system:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                <li>Searches across 30+ major job platforms simultaneously</li>
                <li>Calculates ATS compatibility scores using advanced algorithms</li>
                <li>Filters opportunities by contract type, location, and experience</li>
                <li>Delivers curated job listings directly to your inbox</li>
                <li>Eliminates duplicates and irrelevant postings</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                The Technology Behind the Magic
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Our ATS scoring algorithm uses a weighted approach that prioritizes the most 
                important factors for application success:
              </p>
              <div className="bg-blue-50 p-6 rounded-lg mb-6">
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Skills Match (40%):</strong> Alignment with required technical skills</li>
                  <li><strong>Experience Level (25%):</strong> Years of experience vs. job requirements</li>
                  <li><strong>Keywords (20%):</strong> Presence of industry-specific terminology</li>
                  <li><strong>Location Preference (10%):</strong> Geographic and remote work alignment</li>
                  <li><strong>Job Title Relevance (5%):</strong> Title similarity and career progression</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Built for Developers, By Developers
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                As developers who have experienced the job search process firsthand, we understand 
                the unique challenges in the tech industry. JobHunter Pro is specifically designed 
                to navigate the complex landscape of technical roles, from junior developer positions 
                to senior engineering leadership opportunities.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Open Source & Community Driven
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We believe in transparency and community collaboration. JobHunter Pro is open source, 
                allowing developers to contribute improvements, add new job platforms, and customize 
                the system for their specific needs. Together, we're building the future of 
                intelligent job search automation.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
