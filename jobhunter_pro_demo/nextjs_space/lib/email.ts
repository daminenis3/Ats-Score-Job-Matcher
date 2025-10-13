
interface DemoEmailData {
  jobTitle: string
  totalJobs: number
  averageAtsScore: number
  topJobs: Array<{
    id: string
    title: string
    company: string
    location: string
    atsScore: number
    salaryMin: number | null
    salaryMax: number | null
    contractType: string
    applyUrl: string
  }>
}

export async function sendDemoEmail(email: string, data: DemoEmailData): Promise<void> {
  // In a real application, this would integrate with an email service like SendGrid, Mailgun, etc.
  // For demo purposes, we'll simulate the email sending process
  
  console.log('Demo Email Sent to:', email)
  console.log('Subject: Your JobHunter Pro Demo Results')
  console.log('Job Title:', data.jobTitle)
  console.log('Total Jobs Found:', data.totalJobs)
  console.log('Average ATS Score:', data.averageAtsScore)
  console.log('Top Jobs:', data.topJobs.length)
  
  // Simulate email sending delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // In production, you would use something like:
  /*
  const sgMail = require('@sendgrid/mail')
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)

  const msg = {
    to: email,
    from: 'noreply@jobhunterpro.com',
    subject: 'Your JobHunter Pro Demo Results',
    html: generateEmailHTML(data),
  }

  await sgMail.send(msg)
  */
}

function generateEmailHTML(data: DemoEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Your JobHunter Pro Demo Results</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; }
        .stats { display: flex; justify-content: space-around; margin: 20px 0; }
        .stat { text-align: center; }
        .stat-number { font-size: 2em; font-weight: bold; color: #667eea; }
        .job-card { border: 1px solid #e1e5e9; border-radius: 8px; padding: 16px; margin: 12px 0; }
        .job-title { font-size: 1.2em; font-weight: bold; color: #333; margin-bottom: 8px; }
        .job-company { color: #666; margin-bottom: 4px; }
        .ats-score { background: #10b981; color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.9em; }
        .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e1e5e9; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎯 Your JobHunter Pro Demo Results</h1>
          <p>Automated job search results for: ${data.jobTitle}</p>
        </div>
        
        <div class="stats">
          <div class="stat">
            <div class="stat-number">${data.totalJobs}</div>
            <div>Jobs Found</div>
          </div>
          <div class="stat">
            <div class="stat-number">${data.averageAtsScore}%</div>
            <div>Avg ATS Score</div>
          </div>
        </div>
        
        <h2>🌟 Top Matching Jobs</h2>
        ${data.topJobs.map(job => `
          <div class="job-card">
            <div class="job-title">${job.title}</div>
            <div class="job-company">${job.company} • ${job.location}</div>
            <p>
              <span class="ats-score">${job.atsScore}% ATS Match</span>
              ${job.salaryMin && job.salaryMax ? `• $${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}` : ''}
              • ${job.contractType}
            </p>
          </div>
        `).join('')}
        
        <div class="footer">
          <p>This is a demo of JobHunter Pro's automated job search capabilities.</p>
          <p>⭐ <a href="https://github.com/yourusername/job_search_automation_github">Star us on GitHub</a> to support the project!</p>
        </div>
      </div>
    </body>
    </html>
  `
}
