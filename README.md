# 🎯 ATS-Powered Job Search Automation

An automated job search system that searches multiple platforms, calculates ATS (Applicant Tracking System) compatibility scores, and delivers personalized job recommendations via email.

## 📋 Overview

This project automates the job search process for contract opportunities (C2C, C2H) by:
- Searching across multiple job platforms
- Calculating ATS compatibility scores based on your skills
- Organizing results by location (Columbus OH, Atlanta GA, Remote, Other USA, All Major Cities)
- Sending formatted HTML email reports daily

## ✨ Features

### Current Features
- **ATS Scoring System**: Matches your skills against job requirements with 85%+ threshold
- **Multi-Location Search**: Organizes jobs into 5 sections
  - Columbus, OH
  - Atlanta, GA
  - Remote positions
  - Other USA locations
  - All Major Cities (NYC, SF, Chicago, Seattle, Austin, Boston, etc.)
- **Beautiful HTML Emails**: Professional formatting with clickable apply buttons
- **Skill Highlighting**: Shows matched skills for each job
- **Contract Type Filtering**: C2C, C2H, and Contract positions

### User Profile
- **Position**: Senior Full Stack Developer
- **Experience**: 8 years
- **Skills**: Java, Spring Boot, React, Angular, Node.js, Microservices, REST APIs, SQL, NoSQL, AWS, Azure, CI/CD
- **Preferred Locations**: Columbus OH, Atlanta GA, Remote, USA
- **Contract Types**: C2C, C2H, Contract
- **ATS Threshold**: 85%

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Required Python packages (install via `pip install -r requirements.txt`)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd job-search-automation

# Install dependencies
pip install -r requirements.txt

# Configure your profile
# Edit the user_profile section in process_jobs_final.py
```

### Running the Job Search

```bash
# Run a manual search
python3 process_jobs_final.py

# The script will:
# 1. Process job listings
# 2. Calculate ATS scores
# 3. Generate HTML email (saved as job_digest.html)
# 4. Display summary statistics
```

## 📧 Email Format

The generated email includes:

1. **Header**: Search criteria and date
2. **Summary Dashboard**: Total jobs and breakdown by location
3. **5 Sections**: Jobs organized by location with:
   - Job title and company
   - Location and contract type
   - Salary information
   - ATS compatibility score (color-coded)
   - Matched skills
   - "Apply Now" button

## 🔧 Configuration

### Customizing Your Profile

Edit `process_jobs_final.py`:

```python
user_profile = {
    "name": "Your Job Title",
    "experience_years": 8,
    "email": "your.email@example.com",
    "skills": [
        "Skill1", "Skill2", "Skill3"
        # Add your skills here
    ]
}
```

### ATS Threshold

Modify the threshold in the script (default: 85%):

```python
ats_threshold = 85  # Minimum match percentage
```

### Target Locations

Update locations in the search configuration:

```python
target_locations = {
    "columbus": ["Columbus, OH", "Columbus, Ohio"],
    "atlanta": ["Atlanta, GA", "Atlanta, Georgia"],
    "remote": ["Remote", "Work from Home"],
    # Add more locations
}
```

## 📊 ATS Scoring System

The ATS scoring algorithm:

1. **Skill Matching**: Compares job requirements with your skills
2. **Experience Level**: Considers years of experience
3. **Location Preference**: Prioritizes preferred locations
4. **Contract Type**: Matches C2C, C2H, Contract preferences
5. **Score Calculation**: Weighted average of all factors

**Score Ranges**:
- 🟢 **90-100%**: Excellent match (Green badge)
- 🔴 **85-89%**: Good match (Pink badge)
- Below 85%: Filtered out

## 🗂️ Project Structure

```
job-search-automation/
├── README.md
├── requirements.txt
├── process_jobs_final.py          # Main processing script
├── job_search_analysis.py         # Job search analysis tools
├── extract_job_urls.py            # URL extraction utility
├── test_5_sections.py             # Email format testing
├── job_digest.html                # Generated email output
└── data/
    └── job_listings.json          # Cached job data
```

## 🎨 Demo Web Application

A Next.js web application is available at `jobsearch.abacusai.app` featuring:
- Interactive demo of the job search
- Live ATS score calculation
- Email preview
- Documentation
- GitHub project link

### Running the Demo Locally

```bash
cd nextjs_space
yarn install
yarn dev
```

Access at `http://localhost:3000`

## ⚙️ Automation Setup (Optional)

### Using Cron (Linux/Mac)

```bash
# Edit crontab
crontab -e

# Add this line for daily 8 AM EST execution
0 8 * * * /usr/bin/python3 /path/to/process_jobs_final.py
```

### Using Task Scheduler (Windows)

1. Open Task Scheduler
2. Create Basic Task
3. Set trigger: Daily at 8:00 AM
4. Action: Start a program
5. Program: `python.exe`
6. Arguments: `C:\path\to\process_jobs_final.py`

## 🔮 Future Enhancements

### Planned Features
- [ ] Real-time API integrations with job platforms
- [ ] LinkedIn Jobs API integration
- [ ] Indeed API integration
- [ ] Dice API integration
- [ ] Web scraping for platforms without APIs
- [ ] Database storage for job history
- [ ] Duplicate detection
- [ ] Email delivery via SMTP
- [ ] Resume/cover letter generator
- [ ] Application tracking
- [ ] Interview scheduler integration

### Platform Support (Planned)
- Indeed
- LinkedIn
- Dice
- Monster
- CareerBuilder
- ZipRecruiter
- Glassdoor
- SimplyHired
- Robert Half
- Hired.com
- AngelList
- Stack Overflow Jobs
- GitHub Jobs
- Remote.co
- We Work Remotely
- FlexJobs
- And 15+ more platforms

## 🛠️ Technical Stack

- **Backend**: Python 3.8+
- **Web Framework**: Next.js 14
- **Database**: PostgreSQL (via Prisma)
- **Styling**: Tailwind CSS
- **Email**: HTML templates
- **Deployment**: Vercel / Custom hosting

## 📝 Current Limitations

**Important Note**: The current implementation uses sample/cached job data for demonstration purposes. To achieve real-time job searching across 30+ platforms, additional development is required:

1. API key acquisition for each platform
2. Rate limiting and request management
3. Web scraping infrastructure for non-API platforms
4. Data normalization and deduplication
5. Error handling and retry logic

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Senior Full Stack Developer**
- Email: sivad5712@gmail.com
- LinkedIn: [Your Profile]
- GitHub: [Your GitHub]

## 🙏 Acknowledgments

- Thanks to all job search platforms for their data
- Open source community for tools and libraries
- ATS scoring methodology inspired by industry best practices

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Email: sivad5712@gmail.com
- Check documentation at the web demo

---

**Last Updated**: October 13, 2025

**Version**: 1.0.0

**Status**: Demo/Development Phase
