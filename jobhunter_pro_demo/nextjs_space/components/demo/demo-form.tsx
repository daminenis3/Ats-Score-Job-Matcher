
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Search, Mail, User, MapPin, Briefcase, Target, Settings, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { toast } from 'sonner'
import { DemoResults } from './demo-results'

const commonSkills = [
  'JavaScript', 'Python', 'React', 'Node.js', 'TypeScript', 'Java', 'C++', 'Go',
  'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'Redis', 'GraphQL',
  'Machine Learning', 'Data Science', 'DevOps', 'Microservices', 'API Development'
]

const contractTypes = [
  { id: 'C2C', label: 'C2C (Corp-to-Corp)' },
  { id: 'C2H', label: 'C2H (Contract-to-Hire)' },
  { id: 'W2', label: 'W2 (Full-time Employee)' },
  { id: '1099', label: '1099 (Independent Contractor)' },
]

interface FormData {
  email: string
  jobTitle: string
  skills: string[]
  experience: number
  locations: string[]
  contractTypes: string[]
  atsThreshold: number
}

export function DemoForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<any>(null)
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['JavaScript', 'React', 'Node.js'])
  const [selectedContracts, setSelectedContracts] = useState<string[]>(['C2C', 'C2H', 'W2', '1099'])
  const [atsThreshold, setAtsThreshold] = useState([85])
  const [skillInput, setSkillInput] = useState('')
  const [locationInput, setLocationInput] = useState('')
  const [locations, setLocations] = useState<string[]>(['Remote', 'New York', 'San Francisco'])

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<FormData>({
    defaultValues: {
      email: '',
      jobTitle: 'Full Stack Developer',
      skills: selectedSkills,
      experience: 5,
      locations: locations,
      contractTypes: selectedContracts,
      atsThreshold: 85,
    }
  })

  const addSkill = (skill: string) => {
    if (skill && !selectedSkills.includes(skill)) {
      const newSkills = [...selectedSkills, skill]
      setSelectedSkills(newSkills)
      setValue('skills', newSkills)
      setSkillInput('')
    }
  }

  const removeSkill = (skill: string) => {
    const newSkills = selectedSkills.filter(s => s !== skill)
    setSelectedSkills(newSkills)
    setValue('skills', newSkills)
  }

  const addLocation = () => {
    if (locationInput && !locations.includes(locationInput)) {
      const newLocations = [...locations, locationInput]
      setLocations(newLocations)
      setValue('locations', newLocations)
      setLocationInput('')
    }
  }

  const removeLocation = (location: string) => {
    const newLocations = locations.filter(l => l !== location)
    setLocations(newLocations)
    setValue('locations', newLocations)
  }

  const handleContractChange = (contractId: string, checked: boolean) => {
    let newContracts
    if (checked) {
      newContracts = [...selectedContracts, contractId]
    } else {
      newContracts = selectedContracts.filter(c => c !== contractId)
    }
    setSelectedContracts(newContracts)
    setValue('contractTypes', newContracts)
  }

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          skills: selectedSkills,
          locations: locations,
          contractTypes: selectedContracts,
          atsThreshold: atsThreshold[0],
        }),
      })

      const result = await response.json()

      if (result.success) {
        setResults(result.data)
        toast.success('Demo search completed successfully!')
      } else {
        toast.error(result.error || 'Failed to run demo search')
      }
    } catch (error) {
      console.error('Demo search error:', error)
      toast.error('Failed to run demo search. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (results) {
    return <DemoResults results={results} onReset={() => setResults(null)} />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
    >
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
          <Settings className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Configure Your Demo Search</h2>
          <p className="text-gray-600">Set your preferences to see JobHunter Pro in action</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Email & Job Title */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-gray-500" />
              <span>Email Address *</span>
            </Label>
            <Input
              id="email"
              type="email"
              {...register('email', { required: 'Email is required' })}
              placeholder="your.email@example.com"
              className="pl-10"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="jobTitle" className="flex items-center space-x-2">
              <Briefcase className="w-4 h-4 text-gray-500" />
              <span>Job Title/Role *</span>
            </Label>
            <Input
              id="jobTitle"
              {...register('jobTitle', { required: 'Job title is required' })}
              placeholder="e.g., Full Stack Developer"
              className="pl-10"
            />
            {errors.jobTitle && (
              <p className="text-red-500 text-sm">{errors.jobTitle.message}</p>
            )}
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-4">
          <Label className="flex items-center space-x-2">
            <Target className="w-4 h-4 text-gray-500" />
            <span>Skills & Technologies</span>
          </Label>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedSkills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="px-3 py-1 cursor-pointer hover:bg-red-100 hover:text-red-700 transition-colors"
                onClick={() => removeSkill(skill)}
              >
                {skill} ×
              </Badge>
            ))}
          </div>

          <div className="flex space-x-2">
            <Input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              placeholder="Add a skill..."
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill(skillInput))}
              className="flex-1"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => addSkill(skillInput)}
              disabled={!skillInput}
            >
              Add
            </Button>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-gray-600 mb-2">Quick add popular skills:</p>
            <div className="flex flex-wrap gap-2">
              {commonSkills.filter(skill => !selectedSkills.includes(skill)).map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="cursor-pointer hover:bg-blue-100 hover:text-blue-700 transition-colors"
                  onClick={() => addSkill(skill)}
                >
                  + {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Experience & Locations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="experience" className="flex items-center space-x-2">
              <User className="w-4 h-4 text-gray-500" />
              <span>Years of Experience</span>
            </Label>
            <Input
              id="experience"
              type="number"
              min="0"
              max="50"
              {...register('experience', { 
                required: 'Experience is required',
                min: { value: 0, message: 'Experience cannot be negative' }
              })}
              className="pl-10"
            />
            {errors.experience && (
              <p className="text-red-500 text-sm">{errors.experience.message}</p>
            )}
          </div>

          <div className="space-y-4">
            <Label className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span>Preferred Locations</span>
            </Label>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {locations.map((location) => (
                <Badge
                  key={location}
                  variant="secondary"
                  className="px-3 py-1 cursor-pointer hover:bg-red-100 hover:text-red-700 transition-colors"
                  onClick={() => removeLocation(location)}
                >
                  {location} ×
                </Badge>
              ))}
            </div>

            <div className="flex space-x-2">
              <Input
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                placeholder="Add location..."
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLocation())}
                className="flex-1"
              />
              <Button
                type="button"
                variant="outline"
                onClick={addLocation}
                disabled={!locationInput}
              >
                Add
              </Button>
            </div>
          </div>
        </div>

        {/* Contract Types */}
        <div className="space-y-4">
          <Label>Contract Types</Label>
          <div className="grid grid-cols-2 gap-4">
            {contractTypes.map((contract) => (
              <div key={contract.id} className="flex items-center space-x-2">
                <Checkbox
                  id={contract.id}
                  checked={selectedContracts.includes(contract.id)}
                  onCheckedChange={(checked) => handleContractChange(contract.id, checked as boolean)}
                />
                <Label htmlFor={contract.id} className="text-sm font-normal">
                  {contract.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* ATS Threshold */}
        <div className="space-y-4">
          <Label className="flex items-center justify-between">
            <span>ATS Score Threshold: {atsThreshold[0]}%</span>
            <Badge variant="outline">{atsThreshold[0] >= 90 ? 'Very High' : atsThreshold[0] >= 80 ? 'High' : 'Medium'}</Badge>
          </Label>
          <Slider
            value={atsThreshold}
            onValueChange={setAtsThreshold}
            max={95}
            min={70}
            step={5}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>70% (More Results)</span>
            <span>95% (Best Matches Only)</span>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Running Demo Search...
            </>
          ) : (
            <>
              <Search className="w-5 h-5 mr-2" />
              Run Demo Search
            </>
          )}
        </Button>

        <p className="text-sm text-gray-500 text-center">
          This demo will show you how JobHunter Pro works with sample job data. 
          A summary of results will also be sent to your email.
        </p>
      </form>
    </motion.div>
  )
}
