
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Code, 
  Database, 
  Mail, 
  Cloud, 
  Shield, 
  Zap 
} from 'lucide-react'

const techCategories = [
  {
    category: 'Core Technologies',
    icon: Code,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    technologies: ['Python 3.9+', 'asyncio', 'BeautifulSoup', 'Selenium', 'Requests'],
  },
  {
    category: 'Data & Storage',
    icon: Database,
    color: 'text-green-500',
    bgColor: 'bg-green-50',
    technologies: ['PostgreSQL', 'Redis Cache', 'JSON Processing', 'CSV Export', 'Data Validation'],
  },
  {
    category: 'Email & Notifications',
    icon: Mail,
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
    technologies: ['SMTP Integration', 'HTML Templates', 'SendGrid API', 'Email Scheduling', 'Rich Formatting'],
  },
  {
    category: 'Deployment & Scaling',
    icon: Cloud,
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
    technologies: ['Docker', 'GitHub Actions', 'Cron Scheduling', 'Environment Config', 'Logging'],
  },
  {
    category: 'Security & Reliability',
    icon: Shield,
    color: 'text-red-500',
    bgColor: 'bg-red-50',
    technologies: ['Rate Limiting', 'Error Handling', 'Retry Logic', 'Input Validation', 'Secure Storage'],
  },
  {
    category: 'Performance & Optimization',
    icon: Zap,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-50',
    technologies: ['Concurrent Processing', 'Caching Strategy', 'Memory Management', 'Query Optimization', 'Batch Processing'],
  },
]

export function TechStackSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Built with
            <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Modern Technology
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Robust, scalable, and secure architecture designed for enterprise-grade job search automation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group p-6 ${category.bgColor} rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300`}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className={`w-10 h-10 bg-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className={`w-5 h-5 ${category.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {category.category}
                </h3>
              </div>
              
              <div className="space-y-2">
                {category.technologies.map((tech) => (
                  <div key={tech} className="flex items-center space-x-2">
                    <div className={`w-1.5 h-1.5 ${category.color.replace('text-', 'bg-')} rounded-full`}></div>
                    <span className="text-gray-700 text-sm">{tech}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Architecture Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 p-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            System Architecture
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Code className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Scraping Engine</h4>
              <p className="text-gray-600 text-sm">
                Multi-threaded job scraping with intelligent rate limiting and error recovery
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Database className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900">ATS Processing</h4>
              <p className="text-gray-600 text-sm">
                Weighted scoring algorithm with machine learning for optimal job matching
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Delivery System</h4>
              <p className="text-gray-600 text-sm">
                Automated email delivery with professional HTML formatting and tracking
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
