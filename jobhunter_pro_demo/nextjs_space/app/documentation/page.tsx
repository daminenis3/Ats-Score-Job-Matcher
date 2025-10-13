
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/landing/footer'
import { Code, Download, Settings, Play } from 'lucide-react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Documentation - JobHunter Pro',
  description: 'Quick start guide and documentation for JobHunter Pro job search automation system',
}

export default function DocumentationPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Documentation
            </h1>
            <p className="text-xl text-gray-600">
              Get started with JobHunter Pro in minutes
            </p>
          </div>

          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <Download className="mr-3 text-blue-600" />
                Quick Start Guide
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white border rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">1. Clone Repository</h3>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm overflow-x-auto">
                    git clone https://github.com/yourusername/job_search_automation_github.git
                  </div>
                </div>

                <div className="bg-white border rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">2. Install Dependencies</h3>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm">
                    pip install -r requirements.txt
                  </div>
                </div>

                <div className="bg-white border rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">3. Configure Settings</h3>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm">
                    cp config.example.py config.py
                  </div>
                </div>

                <div className="bg-white border rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">4. Run First Search</h3>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm">
                    python main.py --demo
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <Settings className="mr-3 text-blue-600" />
                Configuration Options
              </h2>
              
              <div className="bg-white border rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Email Settings</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-mono mr-3 mt-0.5">EMAIL_HOST</div>
                    <div>
                      <p className="text-gray-700">SMTP server for sending job alerts</p>
                      <p className="text-sm text-gray-500">Example: smtp.gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-mono mr-3 mt-0.5">EMAIL_PORT</div>
                    <div>
                      <p className="text-gray-700">SMTP port (usually 587 for TLS)</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-mono mr-3 mt-0.5">EMAIL_USER</div>
                    <div>
                      <p className="text-gray-700">Your email address for authentication</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-lg p-6 shadow-sm mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Search Parameters</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-mono mr-3 mt-0.5">JOB_TITLES</div>
                    <div>
                      <p className="text-gray-700">List of job titles to search for</p>
                      <p className="text-sm text-gray-500">Example: ["Software Engineer", "Full Stack Developer"]</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-mono mr-3 mt-0.5">LOCATIONS</div>
                    <div>
                      <p className="text-gray-700">Preferred job locations</p>
                      <p className="text-sm text-gray-500">Example: ["Remote", "San Francisco", "New York"]</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-mono mr-3 mt-0.5">ATS_THRESHOLD</div>
                    <div>
                      <p className="text-gray-700">Minimum ATS score (0-100)</p>
                      <p className="text-sm text-gray-500">Default: 85</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <Play className="mr-3 text-blue-600" />
                Usage Examples
              </h2>
              
              <div className="space-y-6">
                <div className="bg-white border rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Manual Search</h3>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm overflow-x-auto">
                    python main.py --search "Full Stack Developer" --location "Remote" --contract "W2"
                  </div>
                  <p className="text-gray-600 mt-2">Run a one-time search for specific criteria</p>
                </div>

                <div className="bg-white border rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Scheduled Automation</h3>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm overflow-x-auto">
                    python main.py --schedule daily --time "09:00"
                  </div>
                  <p className="text-gray-600 mt-2">Set up daily automated job searches</p>
                </div>

                <div className="bg-white border rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Filter by ATS Score</h3>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm overflow-x-auto">
                    python main.py --ats-min 90 --platforms "linkedin,indeed,glassdoor"
                  </div>
                  <p className="text-gray-600 mt-2">Search only high-scoring opportunities on specific platforms</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <Code className="mr-3 text-blue-600" />
                API Reference
              </h2>
              
              <div className="bg-white border rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Core Functions</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <code className="text-blue-600 font-mono">search_jobs(platforms, criteria)</code>
                    <p className="text-gray-700 mt-1">Main search function across specified platforms</p>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-4">
                    <code className="text-blue-600 font-mono">calculate_ats_score(job, profile)</code>
                    <p className="text-gray-700 mt-1">Calculate ATS compatibility score for a job listing</p>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-4">
                    <code className="text-blue-600 font-mono">send_job_alert(jobs, email)</code>
                    <p className="text-gray-700 mt-1">Send formatted email with job listings</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
