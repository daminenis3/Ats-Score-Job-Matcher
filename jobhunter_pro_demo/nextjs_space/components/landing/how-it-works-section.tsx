
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Settings, Search, Target, Mail } from 'lucide-react'

const steps = [
  {
    icon: Settings,
    step: '01',
    title: 'Configure Your Profile',
    description: 'Set your skills, experience level, location preferences, and desired contract types. Our system learns your preferences.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  {
    icon: Search,
    step: '02',
    title: 'Automated Multi-Platform Search',
    description: 'JobHunter Pro searches across 30+ platforms simultaneously, finding opportunities that match your criteria.',
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
  {
    icon: Target,
    step: '03',
    title: 'ATS Score Calculation',
    description: 'Each job gets an ATS compatibility score based on skills match, experience, keywords, location, and title relevance.',
    color: 'text-green-500',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
  {
    icon: Mail,
    step: '04',
    title: 'Curated Results Delivered',
    description: 'Receive professionally formatted emails with the highest-scoring opportunities, complete with company details and apply links.',
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
  },
]

export function HowItWorksSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How JobHunter Pro
            <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Works for You
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From setup to success - our intelligent system handles the entire job search process
          </p>
        </motion.div>

        <div className="space-y-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col lg:flex-row items-center gap-8 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content */}
              <div className="flex-1 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 ${step.bgColor} ${step.borderColor} border-2 rounded-full flex items-center justify-center`}>
                    <step.icon className={`w-8 h-8 ${step.color}`} />
                  </div>
                  <div className={`text-6xl font-bold ${step.color} opacity-20`}>
                    {step.step}
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Visual */}
              <div className="flex-1">
                <div className={`w-full h-64 ${step.bgColor} ${step.borderColor} border-2 rounded-2xl relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-32 h-32 ${step.color} opacity-10 rounded-full`}>
                      <step.icon className={`w-full h-full ${step.color} opacity-30`} />
                    </div>
                  </div>
                  
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white/50 rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/30 rounded-lg"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 p-8 bg-white rounded-2xl shadow-lg"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Complete Automation Cycle
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            <div className="flex items-center space-x-2 text-gray-600">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Daily Schedule</span>
            </div>
            <div className="hidden md:block text-gray-400">→</div>
            <div className="flex items-center space-x-2 text-gray-600">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span>Multi-Platform Scan</span>
            </div>
            <div className="hidden md:block text-gray-400">→</div>
            <div className="flex items-center space-x-2 text-gray-600">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>ATS Analysis</span>
            </div>
            <div className="hidden md:block text-gray-400">→</div>
            <div className="flex items-center space-x-2 text-gray-600">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span>Email Delivery</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
