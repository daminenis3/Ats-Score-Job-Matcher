
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { calculateAtsScore, getMatchingJobs } from '@/lib/ats-scoring'
import { sendDemoEmail } from '@/lib/email'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, jobTitle, skills, experience, locations, contractTypes, atsThreshold } = body

    // Validation
    if (!email || !jobTitle || !skills || !experience || !locations || !contractTypes) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Save demo request to database
    const demoRequest = await prisma.demoRequest.create({
      data: {
        email,
        jobTitle,
        skills: Array.isArray(skills) ? skills : [skills],
        experience: parseInt(experience),
        locations: Array.isArray(locations) ? locations : [locations],
        contractTypes: Array.isArray(contractTypes) ? contractTypes : [contractTypes],
        atsThreshold: parseInt(atsThreshold) || 85,
      },
    })

    // Get all job listings from database
    const allJobs = await prisma.jobListing.findMany({
      orderBy: { postedDate: 'desc' },
    })

    // Calculate ATS scores and filter matching jobs
    const userProfile = {
      skills: Array.isArray(skills) ? skills : [skills],
      experience: parseInt(experience),
      preferredLocations: Array.isArray(locations) ? locations : [locations],
      preferredContracts: Array.isArray(contractTypes) ? contractTypes : [contractTypes],
    }

    const matchingJobs = getMatchingJobs(
      allJobs,
      userProfile,
      parseInt(atsThreshold) || 85
    )

    // Calculate statistics
    const totalJobs = matchingJobs.length
    const averageAtsScore = totalJobs > 0 
      ? Math.round(matchingJobs.reduce((sum, job) => sum + job.atsScore, 0) / totalJobs)
      : 0

    // Get top locations
    const locationCounts = matchingJobs.reduce((acc, job) => {
      acc[job.location] = (acc[job.location] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const topLocations = Object.entries(locationCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([location, count]) => ({ location, count }))

    // Track analytics
    await prisma.analytics.create({
      data: {
        event: 'demo_run',
        metadata: {
          jobTitle,
          skillsCount: Array.isArray(skills) ? skills.length : 1,
          experience,
          locationsCount: Array.isArray(locations) ? locations.length : 1,
          atsThreshold: parseInt(atsThreshold) || 85,
          resultsCount: totalJobs,
        },
      },
    })

    // Send email (in background, don't wait)
    try {
      await sendDemoEmail(email, {
        jobTitle,
        totalJobs,
        averageAtsScore,
        topJobs: matchingJobs.slice(0, 10), // Top 10 jobs
      })
      
      // Track email sent
      await prisma.analytics.create({
        data: {
          event: 'email_sent',
          metadata: { email, jobCount: totalJobs },
        },
      })
    } catch (emailError) {
      console.error('Failed to send demo email:', emailError)
      // Don't fail the request if email fails
    }

    return NextResponse.json({
      success: true,
      data: {
        requestId: demoRequest.id,
        results: {
          totalJobs,
          averageAtsScore,
          topLocations,
          jobs: matchingJobs,
        },
      },
    })

  } catch (error) {
    console.error('Demo API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
