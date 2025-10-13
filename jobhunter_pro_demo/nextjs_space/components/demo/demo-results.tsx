
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  MapPin, 
  DollarSign, 
  Clock, 
  Star, 
  ExternalLink,
  Filter,
  SortDesc,
  BarChart3,
  Mail,
  Download,
  Share2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import Image from 'next/image'
import { toast } from 'sonner'

interface JobListing {
  id: string
  title: string
  company: string
  companyLogo: string | null
  location: string
  salaryMin: number | null
  salaryMax: number | null
  contractType: string
  requirements: string[]
  atsScore: number
  applyUrl: string
  isRemote: boolean
  experienceLevel: string
}

interface DemoResultsProps {
  results: {
    totalJobs: number
    averageAtsScore: number
    topLocations: Array<{ location: string; count: number }>
    jobs: JobListing[]
  }
  onReset: () => void
}

export function DemoResults({ results, onReset }: DemoResultsProps) {
  const [sortBy, setSortBy] = useState('atsScore')
  const [filterBy, setFilterBy] = useState('all')
  const [filteredJobs, setFilteredJobs] = useState(results.jobs)

  const handleSort = (value: string) => {
    setSortBy(value)
    let sorted = [...filteredJobs]
    
    switch (value) {
      case 'atsScore':
        sorted.sort((a, b) => b.atsScore - a.atsScore)
        break
      case 'salary':
        sorted.sort((a, b) => {
          const salaryA = a.salaryMax || a.salaryMin || 0
          const salaryB = b.salaryMax || b.salaryMin || 0
          return salaryB - salaryA
        })
        break
      case 'company':
        sorted.sort((a, b) => a.company.localeCompare(b.company))
        break
      default:
        break
    }
    
    setFilteredJobs(sorted)
  }

  const handleFilter = (value: string) => {
    setFilterBy(value)
    let filtered = results.jobs
    
    if (value !== 'all') {
      filtered = results.jobs.filter(job => {
        switch (value) {
          case 'remote':
            return job.isRemote
          case 'high-salary':
            return job.salaryMax && job.salaryMax >= 150000
          case 'senior':
            return job.experienceLevel.toLowerCase().includes('senior')
          case 'w2':
            return job.contractType === 'W2'
          default:
            return true
        }
      })
    }
    
    setFilteredJobs(filtered)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My JobHunter Pro Demo Results',
          text: `Found ${results.totalJobs} jobs with an average ATS score of ${results.averageAtsScore}%`,
          url: window.location.href,
        })
      } catch (error) {
        console.error('Error sharing:', error)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
  }

  const getAtsScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-blue-600 bg-blue-100'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const formatSalary = (min: number | null, max: number | null) => {
    if (!min && !max) return 'Salary not disclosed'
    if (!max) return `$${min?.toLocaleString()}+`
    if (!min) return `Up to $${max?.toLocaleString()}`
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          onClick={onReset}
          variant="outline"
          className="flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>New Search</span>
        </Button>
        
        <div className="flex items-center space-x-2">
          <Button
            onClick={handleShare}
            variant="outline"
            size="sm"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" size="sm">
            <Mail className="w-4 h-4 mr-2" />
            Email Results
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Jobs Found</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{results.totalJobs}</div>
            <p className="text-sm text-gray-500 mt-1">Matching your criteria</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Average ATS Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{results.averageAtsScore}%</div>
            <p className="text-sm text-gray-500 mt-1">High compatibility</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Top Locations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {results.topLocations.slice(0, 3).map((loc, index) => (
                <div key={loc.location} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">{loc.location}</span>
                  <Badge variant="outline" className="text-xs">{loc.count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0 space-x-0 sm:space-x-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium">Filter:</span>
            <Select value={filterBy} onValueChange={handleFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Jobs</SelectItem>
                <SelectItem value="remote">Remote Only</SelectItem>
                <SelectItem value="high-salary">High Salary</SelectItem>
                <SelectItem value="senior">Senior Level</SelectItem>
                <SelectItem value="w2">W2 Only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <SortDesc className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium">Sort:</span>
            <Select value={sortBy} onValueChange={handleSort}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="atsScore">ATS Score</SelectItem>
                <SelectItem value="salary">Salary</SelectItem>
                <SelectItem value="company">Company</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="text-sm text-gray-600">
          Showing {filteredJobs.length} of {results.totalJobs} jobs
        </div>
      </div>

      {/* Job Listings */}
      <div className="space-y-6">
        {filteredJobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    {/* Company Logo */}
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden relative">
                      {job.companyLogo ? (
                        <Image
                          src={job.companyLogo}
                          alt={`${job.company} logo`}
                          fill
                          className="object-contain"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                          {job.company.charAt(0)}
                        </div>
                      )}
                    </div>

                    {/* Job Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-lg text-gray-600 mb-2">{job.company}</p>
                      
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                          {job.isRemote && <Badge variant="secondary" className="ml-1 text-xs">Remote</Badge>}
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span>{formatSalary(job.salaryMin, job.salaryMax)}</span>
                        </div>

                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{job.contractType}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ATS Score */}
                  <div className="text-right">
                    <Badge className={`${getAtsScoreColor(job.atsScore)} font-semibold`}>
                      {job.atsScore}% ATS Match
                    </Badge>
                    <div className="flex items-center mt-2 text-sm text-gray-500">
                      <Star className="w-4 h-4 mr-1" />
                      <span>{job.experienceLevel}</span>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.slice(0, 6).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {job.requirements.length > 6 && (
                      <Badge variant="outline" className="text-xs">
                        +{job.requirements.length - 6} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Apply Button */}
                <div className="flex justify-end">
                  <Button 
                    className="group/btn"
                    onClick={() => window.open(job.applyUrl, '_blank')}
                  >
                    <span>Apply Now</span>
                    <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Analytics Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <span>Search Analytics</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {results.jobs.filter(j => j.atsScore >= 90).length}
              </div>
              <div className="text-sm text-gray-600">Excellent Matches (90%+)</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">
                {results.jobs.filter(j => j.isRemote).length}
              </div>
              <div className="text-sm text-gray-600">Remote Opportunities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">
                {results.jobs.filter(j => j.contractType === 'W2').length}
              </div>
              <div className="text-sm text-gray-600">W2 Full-time Positions</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
