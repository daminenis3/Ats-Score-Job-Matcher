
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const companyLogos = {
  'Google': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png',
  'Microsoft': 'https://mailmeteor.com/logos/assets/PNG/Microsoft_Logo_512px.png',
  'Amazon': 'https://static.vecteezy.com/system/resources/previews/019/766/415/non_2x/amazon-logo-amazon-icon-transparent-free-png.png',
  'Apple': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Icon-Mac.svg/1024px-Icon-Mac.svg.png',
  'Meta': 'https://www.citypng.com/public/uploads/preview/hd-facebook-meta-logo-png-701751694777707v6bil7t1yh.png',
  'Netflix': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Netflix_icon.svg/1024px-Netflix_icon.svg.png',
  'Uber': 'https://cdn.freebiesupply.com/logos/large/2x/uber-15-logo-png-transparent.png',
  'Airbnb': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Airbnb_meaningful_logo.svg/2048px-Airbnb_meaningful_logo.svg.png',
  'Spotify': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/2048px-Spotify_logo_without_text.svg.png',
  'Slack': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Slack_icon_2019.svg/2048px-Slack_icon_2019.svg.png',
  'Zoom': 'https://www.citypng.com/public/uploads/preview/hd-blue-zoom-logo-transparent-background-701751694778208prvtgcdfwk.png',
  'Shopify': 'https://www.citypng.com/public/uploads/preview/high-resolution-shopify-official-logo-701751694791300uhxocgr6bv.png',
  'Stripe': 'https://cdn-icons-png.flaticon.com/512/5968/5968382.png',
  'Twilio': 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Twilio_logo.png',
  'MongoDB': 'https://icon.icepanel.io/Technology/svg/MongoDB.svg',
  'Salesforce': 'https://icon.icepanel.io/Technology/svg/Salesforce.svg',
  'Adobe': 'https://cdn.freebiesupply.com/logos/large/2x/adobe-1-logo-png-transparent.png',
  'Oracle': 'https://cdn.freebiesupply.com/logos/large/2x/oracle-2-logo-png-transparent.png',
  'Intel': 'https://cdn.freebiesupply.com/logos/large/2x/intel-1-logo-png-transparent.png',
  'NVIDIA': 'https://www.citypng.com/public/uploads/preview/hd-nvidia-brand-logo-transparent-png-701751694706408wnummjaetw.png'
}

const sampleJobs = [
  {
    title: 'Senior Full Stack Developer',
    company: 'Google',
    location: 'Mountain View, CA',
    salaryMin: 180000,
    salaryMax: 250000,
    contractType: 'W2',
    description: 'Join Google\'s core engineering team to build scalable web applications that serve billions of users worldwide.',
    requirements: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'GCP', 'Kubernetes'],
    applyUrl: 'https://careers.google.com',
    isRemote: false,
    experienceLevel: 'Senior',
  },
  {
    title: 'Cloud Solutions Architect',
    company: 'Microsoft',
    location: 'Seattle, WA',
    salaryMin: 170000,
    salaryMax: 230000,
    contractType: 'W2',
    description: 'Design and implement cloud infrastructure solutions on Azure for enterprise clients.',
    requirements: ['Azure', 'C#', 'PowerShell', 'DevOps', 'Terraform', 'Docker', 'Microservices'],
    applyUrl: 'https://careers.microsoft.com',
    isRemote: true,
    experienceLevel: 'Senior',
  },
  {
    title: 'Frontend Engineer',
    company: 'Netflix',
    location: 'Los Gatos, CA',
    salaryMin: 150000,
    salaryMax: 200000,
    contractType: 'W2',
    description: 'Build engaging user interfaces for Netflix\'s streaming platform used by 200+ million subscribers.',
    requirements: ['React', 'JavaScript', 'TypeScript', 'CSS', 'Redux', 'GraphQL', 'Jest'],
    applyUrl: 'https://jobs.netflix.com',
    isRemote: false,
    experienceLevel: 'Mid',
  },
  {
    title: 'DevOps Engineer',
    company: 'Amazon',
    location: 'Remote',
    salaryMin: 140000,
    salaryMax: 190000,
    contractType: 'W2',
    description: 'Manage AWS infrastructure and CI/CD pipelines for e-commerce platform serving millions of customers.',
    requirements: ['AWS', 'Docker', 'Kubernetes', 'Python', 'Terraform', 'Jenkins', 'Linux'],
    applyUrl: 'https://amazon.jobs',
    isRemote: true,
    experienceLevel: 'Mid',
  },
  {
    title: 'iOS Developer',
    company: 'Apple',
    location: 'Cupertino, CA',
    salaryMin: 160000,
    salaryMax: 220000,
    contractType: 'W2',
    description: 'Develop innovative iOS applications and contribute to the next generation of mobile experiences.',
    requirements: ['Swift', 'Objective-C', 'iOS SDK', 'Xcode', 'Core Data', 'UIKit', 'SwiftUI'],
    applyUrl: 'https://jobs.apple.com',
    isRemote: false,
    experienceLevel: 'Mid',
  },
  {
    title: 'Data Engineer',
    company: 'Uber',
    location: 'San Francisco, CA',
    salaryMin: 155000,
    salaryMax: 210000,
    contractType: 'W2',
    description: 'Build and maintain data pipelines processing billions of ride and delivery events daily.',
    requirements: ['Python', 'Spark', 'Kafka', 'Airflow', 'SQL', 'Hadoop', 'Scala'],
    applyUrl: 'https://uber.com/careers',
    isRemote: true,
    experienceLevel: 'Senior',
  },
  {
    title: 'Backend Engineer',
    company: 'Airbnb',
    location: 'Remote',
    salaryMin: 145000,
    salaryMax: 195000,
    contractType: 'W2',
    description: 'Develop scalable backend services powering the world\'s largest home-sharing marketplace.',
    requirements: ['Ruby', 'Rails', 'Java', 'MySQL', 'Redis', 'Elasticsearch', 'Kubernetes'],
    applyUrl: 'https://careers.airbnb.com',
    isRemote: true,
    experienceLevel: 'Mid',
  },
  {
    title: 'Machine Learning Engineer',
    company: 'Spotify',
    location: 'New York, NY',
    salaryMin: 170000,
    salaryMax: 240000,
    contractType: 'W2',
    description: 'Build ML models for music recommendation systems serving 400+ million active users.',
    requirements: ['Python', 'TensorFlow', 'PyTorch', 'Scala', 'Spark', 'Kubernetes', 'GCP'],
    applyUrl: 'https://lifeatspotify.com',
    isRemote: true,
    experienceLevel: 'Senior',
  },
  {
    title: 'Software Engineer',
    company: 'Slack',
    location: 'Remote',
    salaryMin: 130000,
    salaryMax: 175000,
    contractType: 'W2',
    description: 'Build features for the communication platform that connects teams across the globe.',
    requirements: ['JavaScript', 'React', 'Node.js', 'GraphQL', 'PostgreSQL', 'Redis', 'AWS'],
    applyUrl: 'https://slack.com/careers',
    isRemote: true,
    experienceLevel: 'Mid',
  },
  {
    title: 'Platform Engineer',
    company: 'Stripe',
    location: 'San Francisco, CA',
    salaryMin: 165000,
    salaryMax: 225000,
    contractType: 'W2',
    description: 'Build infrastructure tools and platforms that support Stripe\'s payment processing systems.',
    requirements: ['Go', 'Ruby', 'Kubernetes', 'AWS', 'Terraform', 'Docker', 'PostgreSQL'],
    applyUrl: 'https://stripe.com/jobs',
    isRemote: true,
    experienceLevel: 'Senior',
  },
  {
    title: 'Full Stack Developer',
    company: 'Shopify',
    location: 'Ottawa, Canada',
    salaryMin: 110000,
    salaryMax: 150000,
    contractType: 'C2H',
    description: 'Develop e-commerce solutions helping merchants build their online businesses.',
    requirements: ['Ruby', 'Rails', 'JavaScript', 'React', 'GraphQL', 'MySQL', 'Redis'],
    applyUrl: 'https://shopify.com/careers',
    isRemote: true,
    experienceLevel: 'Mid',
  },
  {
    title: 'Security Engineer',
    company: 'Meta',
    location: 'Menlo Park, CA',
    salaryMin: 175000,
    salaryMax: 245000,
    contractType: 'W2',
    description: 'Protect the security and privacy of billions of users across Facebook, Instagram, and WhatsApp.',
    requirements: ['Python', 'C++', 'Linux', 'Network Security', 'Incident Response', 'Cryptography', 'Penetration Testing'],
    applyUrl: 'https://careers.facebook.com',
    isRemote: false,
    experienceLevel: 'Senior',
  },
  {
    title: 'Frontend Developer',
    company: 'Zoom',
    location: 'San Jose, CA',
    salaryMin: 125000,
    salaryMax: 170000,
    contractType: 'C2C',
    description: 'Build user interfaces for video conferencing platform used by millions daily.',
    requirements: ['JavaScript', 'React', 'TypeScript', 'CSS', 'WebRTC', 'Redux', 'Jest'],
    applyUrl: 'https://zoom.us/careers',
    isRemote: true,
    experienceLevel: 'Mid',
  },
  {
    title: 'Database Administrator',
    company: 'MongoDB',
    location: 'Remote',
    salaryMin: 120000,
    salaryMax: 165000,
    contractType: '1099',
    description: 'Manage and optimize MongoDB deployments for enterprise customers worldwide.',
    requirements: ['MongoDB', 'NoSQL', 'Python', 'Shell Scripting', 'Linux', 'Performance Tuning', 'Replication'],
    applyUrl: 'https://mongodb.com/careers',
    isRemote: true,
    experienceLevel: 'Mid',
  },
  {
    title: 'Solutions Engineer',
    company: 'Twilio',
    location: 'Remote',
    salaryMin: 135000,
    salaryMax: 180000,
    contractType: 'W2',
    description: 'Help customers integrate Twilio\'s communication APIs into their applications.',
    requirements: ['JavaScript', 'Python', 'REST APIs', 'Node.js', 'PHP', 'Java', 'Communication APIs'],
    applyUrl: 'https://twilio.com/company/jobs',
    isRemote: true,
    experienceLevel: 'Mid',
  },
  {
    title: 'Principal Engineer',
    company: 'Adobe',
    location: 'San Jose, CA',
    salaryMin: 200000,
    salaryMax: 280000,
    contractType: 'W2',
    description: 'Lead technical architecture for Creative Cloud applications used by millions of creators.',
    requirements: ['C++', 'JavaScript', 'Architecture Design', 'Team Leadership', 'Scalability', 'Performance Optimization', 'Mentoring'],
    applyUrl: 'https://adobe.com/careers',
    isRemote: false,
    experienceLevel: 'Senior',
  },
  {
    title: 'Cloud Engineer',
    company: 'Salesforce',
    location: 'Remote',
    salaryMin: 140000,
    salaryMax: 185000,
    contractType: 'C2H',
    description: 'Build and maintain cloud infrastructure supporting the world\'s #1 CRM platform.',
    requirements: ['AWS', 'Java', 'Kubernetes', 'Docker', 'Terraform', 'Python', 'Salesforce Platform'],
    applyUrl: 'https://salesforce.com/company/careers',
    isRemote: true,
    experienceLevel: 'Mid',
  },
  {
    title: 'Embedded Software Engineer',
    company: 'Intel',
    location: 'Santa Clara, CA',
    salaryMin: 130000,
    salaryMax: 175000,
    contractType: 'W2',
    description: 'Develop firmware and drivers for next-generation Intel processors and chipsets.',
    requirements: ['C', 'C++', 'Assembly', 'RTOS', 'Linux Kernel', 'Embedded Systems', 'Hardware Debugging'],
    applyUrl: 'https://intel.com/jobs',
    isRemote: false,
    experienceLevel: 'Mid',
  },
  {
    title: 'AI Research Engineer',
    company: 'NVIDIA',
    location: 'Santa Clara, CA',
    salaryMin: 180000,
    salaryMax: 260000,
    contractType: 'W2',
    description: 'Research and develop cutting-edge AI algorithms for GPU-accelerated computing.',
    requirements: ['Python', 'CUDA', 'PyTorch', 'TensorFlow', 'C++', 'Deep Learning', 'Computer Vision'],
    applyUrl: 'https://nvidia.com/careers',
    isRemote: true,
    experienceLevel: 'Senior',
  },
  {
    title: 'Database Engineer',
    company: 'Oracle',
    location: 'Redwood City, CA',
    salaryMin: 145000,
    salaryMax: 195000,
    contractType: 'W2',
    description: 'Optimize and maintain Oracle database systems for enterprise customers.',
    requirements: ['Oracle Database', 'SQL', 'PL/SQL', 'Linux', 'Performance Tuning', 'Backup Recovery', 'RAC'],
    applyUrl: 'https://oracle.com/careers',
    isRemote: false,
    experienceLevel: 'Senior',
  }
]

async function main() {
  console.log('Starting database seed...')

  try {
    // Clear existing data
    await prisma.jobListing.deleteMany()
    await prisma.demoRequest.deleteMany()
    await prisma.analytics.deleteMany()

    console.log('Cleared existing data')

    // Insert sample job listings
    for (const job of sampleJobs) {
      await prisma.jobListing.create({
        data: {
          title: job.title,
          company: job.company,
          companyLogo: companyLogos[job.company as keyof typeof companyLogos] || null,
          location: job.location,
          salaryMin: job.salaryMin,
          salaryMax: job.salaryMax,
          contractType: job.contractType,
          description: job.description,
          requirements: job.requirements,
          atsScore: 0, // Will be calculated dynamically
          applyUrl: job.applyUrl,
          isRemote: job.isRemote,
          experienceLevel: job.experienceLevel,
          postedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random date within last 7 days
        },
      })
    }

    console.log(`Created ${sampleJobs.length} job listings`)

    // Create some sample analytics data
    const analyticsEvents = [
      'demo_run',
      'email_sent',
      'github_click',
      'contact_form_submitted',
    ]

    for (let i = 0; i < 50; i++) {
      const randomEvent = analyticsEvents[Math.floor(Math.random() * analyticsEvents.length)]
      await prisma.analytics.create({
        data: {
          event: randomEvent,
          metadata: {
            timestamp: new Date().toISOString(),
            sampleData: true,
          },
          createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
        },
      })
    }

    console.log('Created sample analytics data')
    console.log('Database seed completed successfully! 🎉')

  } catch (error) {
    console.error('Error seeding database:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error('Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
