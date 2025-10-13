
import Link from 'next/link'
import { Search, Github, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Search className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">JobHunter Pro</span>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Intelligent job search automation across 30+ platforms with ATS scoring, 
              smart filtering, and email automation. Find your perfect role faster.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://github.com/yourusername/job_search_automation_github"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                aria-label="GitHub Repository"
              >
                <Github className="w-5 h-5" />
              </a>
              <Link
                href="/contact"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                aria-label="Contact Us"
              >
                <Mail className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navigation</h3>
            <nav className="space-y-2">
              <Link href="/demo" className="block text-gray-400 hover:text-white transition-colors">
                Demo
              </Link>
              <Link href="/about" className="block text-gray-400 hover:text-white transition-colors">
                About
              </Link>
              <Link href="/documentation" className="block text-gray-400 hover:text-white transition-colors">
                Documentation
              </Link>
              <Link href="/contact" className="block text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <nav className="space-y-2">
              <a
                href="https://github.com/yourusername/job_search_automation_github"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Source Code
              </a>
              <a
                href="https://github.com/yourusername/job_search_automation_github/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Report Issues
              </a>
              <a
                href="https://github.com/yourusername/job_search_automation_github/discussions"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Community
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 JobHunter Pro. Open source project built with ❤️ for the developer community.
          </p>
        </div>
      </div>
    </footer>
  )
}
