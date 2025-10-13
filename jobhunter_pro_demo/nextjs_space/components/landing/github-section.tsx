
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, Star, GitFork, Eye, ExternalLink } from 'lucide-react'

export function GitHubSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleGitHubClick = async () => {
    try {
      await fetch('/api/analytics/github-click', { method: 'POST' })
    } catch (error) {
      console.error('Failed to track GitHub click:', error)
    }
  }

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Open Source & 
            <span className="block mt-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Community Driven
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            JobHunter Pro is completely open source. Contribute, customize, and help us build the future of job search automation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - GitHub Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                <Github className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">JobHunter Pro</h3>
                <p className="text-gray-300">Automated Job Search System</p>
              </div>
            </div>

            {/* GitHub Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-lg p-4 text-center backdrop-blur-sm">
                <Star className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
                <div className="text-2xl font-bold">1.2k</div>
                <div className="text-sm text-gray-300">Stars</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center backdrop-blur-sm">
                <GitFork className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                <div className="text-2xl font-bold">234</div>
                <div className="text-sm text-gray-300">Forks</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center backdrop-blur-sm">
                <Eye className="w-6 h-6 mx-auto mb-2 text-green-400" />
                <div className="text-2xl font-bold">89</div>
                <div className="text-sm text-gray-300">Watchers</div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold">What's Inside:</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span>Complete source code with documentation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Docker containerization for easy deployment</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span>Configuration templates and examples</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Unit tests and integration tests</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <span>CI/CD pipeline with GitHub Actions</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right side - CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm border border-white/20"
          >
            <h3 className="text-3xl font-bold mb-6 text-center">
              Join Our Community
            </h3>
            
            <div className="space-y-6">
              <p className="text-gray-300 text-center leading-relaxed">
                Star the repository to support the project and stay updated with the latest features. 
                Your feedback and contributions help make JobHunter Pro better for everyone.
              </p>

              <div className="flex flex-col space-y-4">
                <a
                  href="https://github.com/yourusername/job_search_automation_github"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleGitHubClick}
                  className="group flex items-center justify-center space-x-3 bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  <Github className="w-5 h-5" />
                  <span>View on GitHub</span>
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                <button
                  onClick={handleGitHubClick}
                  className="group flex items-center justify-center space-x-3 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:border-white hover:bg-white/10 transition-all duration-300"
                >
                  <Star className="w-5 h-5 group-hover:fill-current transition-all" />
                  <span>Star Repository</span>
                </button>
              </div>
            </div>

            {/* Community stats */}
            <div className="mt-8 pt-6 border-t border-white/20">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-400">50+</div>
                  <div className="text-sm text-gray-300">Contributors</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">100%</div>
                  <div className="text-sm text-gray-300">Open Source</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
