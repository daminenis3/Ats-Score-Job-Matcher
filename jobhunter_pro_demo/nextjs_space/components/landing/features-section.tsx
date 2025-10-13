
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Search, 
  Target, 
  Mail, 
  Filter, 
  BarChart3, 
  Clock, 
  Shield, 
  Zap 
} from 'lucide-react'

const features = [
  {
    icon: Search,
    title: 'Multi-Platform Search',
    description: 'Automatically search across 30+ job platforms including Indeed, LinkedIn, Glassdoor, and specialized tech boards.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-100',
  },
  {
    icon: Target,
    title: 'ATS Scoring Algorithm',
    description: 'Intelligent compatibility scoring using weighted algorithms (Skills 40%, Experience 25%, Keywords 20%).',
    color: 'text-purple-500',
    bgColor: 'bg-purple-100',
  },
  {
    icon: Mail,
    title: 'Email Automation',
    description: 'Receive professionally formatted HTML emails with curated job listings delivered to your inbox.',
    color: 'text-green-500',
    bgColor: 'bg-green-100',
  },
  {
    icon: Filter,
    title: 'Smart Filtering',
    description: 'Filter by contract type (C2C, C2H, W2, 1099), location preferences, salary range, and experience level.',
    color: 'text-orange-500',
    bgColor: 'bg-orange-100',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Track application success rates, ATS scores, and identify the most promising opportunities.',
    color: 'text-red-500',
    bgColor: 'bg-red-100',
  },
  {
    icon: Clock,
    title: 'Scheduled Automation',
    description: 'Set up daily, weekly, or custom schedules to continuously monitor new job postings.',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-100',
  },
  {
    icon: Shield,
    title: 'Duplicate Detection',
    description: 'Advanced algorithms eliminate duplicate postings across platforms, saving you time and effort.',
    color: 'text-teal-500',
    bgColor: 'bg-teal-100',
  },
  {
    icon: Zap,
    title: 'Rate Limiting & Safety',
    description: 'Built-in rate limiting and error handling ensure reliable operation without getting blocked.',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-100',
  },
]

export function FeaturesSection() {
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
            Powerful Features for 
            <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Modern Job Search
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to automate your job search and land your dream role faster
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
