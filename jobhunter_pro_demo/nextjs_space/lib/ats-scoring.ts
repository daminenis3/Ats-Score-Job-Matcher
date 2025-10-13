
interface UserProfile {
  skills: string[]
  experience: number
  preferredLocations: string[]
  preferredContracts: string[]
}

interface JobListing {
  id: string
  title: string
  company: string
  companyLogo: string | null
  location: string
  salaryMin: number | null
  salaryMax: number | null
  contractType: string
  description: string
  requirements: string[]
  atsScore?: number
  applyUrl: string
  isRemote: boolean
  experienceLevel: string
  postedDate: Date
}

export function calculateAtsScore(job: JobListing, profile: UserProfile): number {
  let score = 0

  // Skills Match (40% weight)
  const skillsMatch = calculateSkillsMatch(job.requirements, profile.skills)
  score += skillsMatch * 0.4

  // Experience Level (25% weight)
  const experienceMatch = calculateExperienceMatch(job.experienceLevel, profile.experience)
  score += experienceMatch * 0.25

  // Keywords (20% weight) - Based on job description and title
  const keywordsMatch = calculateKeywordsMatch(job, profile.skills)
  score += keywordsMatch * 0.2

  // Location Preference (10% weight)
  const locationMatch = calculateLocationMatch(job.location, job.isRemote, profile.preferredLocations)
  score += locationMatch * 0.1

  // Job Title Relevance (5% weight)
  const titleMatch = calculateTitleMatch(job.title, profile.skills)
  score += titleMatch * 0.05

  return Math.round(score)
}

function calculateSkillsMatch(jobRequirements: string[], userSkills: string[]): number {
  if (!jobRequirements?.length || !userSkills?.length) return 0

  const normalizeSkill = (skill: string) => skill?.toLowerCase()?.trim()
  const normalizedJobSkills = jobRequirements.map(normalizeSkill)
  const normalizedUserSkills = userSkills.map(normalizeSkill)

  let matchCount = 0
  let partialMatchCount = 0

  normalizedJobSkills.forEach(jobSkill => {
    if (normalizedUserSkills.includes(jobSkill)) {
      matchCount++
    } else {
      // Check for partial matches (e.g., "React" matches "ReactJS")
      const hasPartialMatch = normalizedUserSkills.some(userSkill => 
        userSkill.includes(jobSkill) || jobSkill.includes(userSkill)
      )
      if (hasPartialMatch) {
        partialMatchCount++
      }
    }
  })

  const totalScore = (matchCount * 100) + (partialMatchCount * 50)
  const maxScore = normalizedJobSkills.length * 100
  
  return Math.min(100, (totalScore / maxScore) * 100)
}

function calculateExperienceMatch(jobExperienceLevel: string, userExperience: number): number {
  const level = jobExperienceLevel?.toLowerCase() || ''
  
  if (level.includes('entry') || level.includes('junior')) {
    if (userExperience <= 2) return 100
    if (userExperience <= 4) return 80
    return 60
  }
  
  if (level.includes('mid') || level.includes('intermediate')) {
    if (userExperience >= 3 && userExperience <= 6) return 100
    if (userExperience >= 1 && userExperience <= 8) return 80
    return 60
  }
  
  if (level.includes('senior') || level.includes('lead') || level.includes('principal')) {
    if (userExperience >= 5) return 100
    if (userExperience >= 3) return 70
    return 40
  }

  // Default scoring based on years
  if (userExperience >= 5) return 85
  if (userExperience >= 2) return 75
  return 60
}

function calculateKeywordsMatch(job: JobListing, userSkills: string[]): number {
  const text = `${job.title} ${job.description}`.toLowerCase()
  const normalizedSkills = userSkills.map(skill => skill?.toLowerCase()?.trim())
  
  let matchCount = 0
  normalizedSkills.forEach(skill => {
    if (text.includes(skill)) {
      matchCount++
    }
  })

  return normalizedSkills.length > 0 ? (matchCount / normalizedSkills.length) * 100 : 0
}

function calculateLocationMatch(jobLocation: string, isRemote: boolean, preferredLocations: string[]): number {
  const normalizedJobLocation = jobLocation?.toLowerCase()?.trim()
  const normalizedPreferences = preferredLocations.map(loc => loc?.toLowerCase()?.trim())

  // Perfect match for remote preference
  if (normalizedPreferences.includes('remote') && isRemote) {
    return 100
  }

  // Check for location matches
  let bestMatch = 0
  normalizedPreferences.forEach(preferred => {
    if (preferred === 'remote' && isRemote) {
      bestMatch = Math.max(bestMatch, 100)
    } else if (normalizedJobLocation?.includes(preferred) || preferred?.includes(normalizedJobLocation)) {
      bestMatch = Math.max(bestMatch, 100)
    } else if (normalizedJobLocation && preferred) {
      // Partial city/state matches
      const jobParts = normalizedJobLocation.split(/[,\s]+/)
      const prefParts = preferred.split(/[,\s]+/)
      
      const hasPartialMatch = jobParts.some(jobPart => 
        prefParts.some(prefPart => 
          jobPart.includes(prefPart) || prefPart.includes(jobPart)
        )
      )
      
      if (hasPartialMatch) {
        bestMatch = Math.max(bestMatch, 70)
      }
    }
  })

  return bestMatch
}

function calculateTitleMatch(jobTitle: string, userSkills: string[]): number {
  const normalizedTitle = jobTitle?.toLowerCase() || ''
  const normalizedSkills = userSkills.map(skill => skill?.toLowerCase()?.trim())

  let matchCount = 0
  normalizedSkills.forEach(skill => {
    if (normalizedTitle.includes(skill)) {
      matchCount++
    }
  })

  // Bonus for common developer titles
  const devTitles = ['developer', 'engineer', 'programmer', 'architect', 'lead', 'senior', 'full stack', 'frontend', 'backend']
  let titleBonus = 0
  devTitles.forEach(title => {
    if (normalizedTitle.includes(title)) {
      titleBonus += 10
    }
  })

  const skillScore = normalizedSkills.length > 0 ? (matchCount / normalizedSkills.length) * 70 : 0
  return Math.min(100, skillScore + titleBonus)
}

export function getMatchingJobs(
  jobs: JobListing[],
  profile: UserProfile,
  minAtsScore: number = 85
): (JobListing & { atsScore: number })[] {
  return jobs
    .map(job => ({
      ...job,
      atsScore: calculateAtsScore(job, profile)
    }))
    .filter(job => {
      // Filter by ATS score
      if (job.atsScore < minAtsScore) return false
      
      // Filter by contract type preference
      if (profile.preferredContracts.length > 0 && !profile.preferredContracts.includes(job.contractType)) {
        return false
      }

      return true
    })
    .sort((a, b) => b.atsScore - a.atsScore) // Sort by ATS score descending
}
