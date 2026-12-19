export interface SampleCv {
  id: string
  title: string
  category: 'Tech' | 'Non-tech'
  preview: string
  buildText: (candidateName: string, location: string) => string
}

export const sampleCvs: SampleCv[] = [
  {
    id: 'frontend-developer',
    title: 'Frontend developer',
    category: 'Tech',
    preview: 'Entry-level web projects, interface work, and JavaScript debugging.',
    buildText: (candidateName, location) => `Name: ${candidateName}
Location: ${location}
Education: Completed a fictional web development learning programme.
Work: Built a responsive sample storefront and improved its product page layout.
Skills: HTML, CSS, JavaScript Bug Fix
Character: Works carefully and explains technical decisions clearly.`,
  },
  {
    id: 'data-analyst-excel',
    title: 'Data analyst (Excel)',
    category: 'Tech',
    preview: 'Spreadsheet reporting, sales summaries, and practical Excel work.',
    buildText: (candidateName, location) => `Name: ${candidateName}
Location: ${location}
Education: Completed a fictional introductory data analysis course.
Work: Prepared a sample monthly sales report and checked totals against source rows.
Skills: Business Operations (Excel), data cleaning, charting
Character: Works under pressure and checks figures before sharing results.`,
  },
  {
    id: 'it-support',
    title: 'IT support',
    category: 'Tech',
    preview: 'Device setup, troubleshooting, and clear support notes.',
    buildText: (candidateName, location) => `Name: ${candidateName}
Location: ${location}
Education: Completed a fictional IT support fundamentals programme.
Work: Documented a sample laptop setup and resolved common account and printer issues.
Skills: IT support, troubleshooting, device setup
Character: Patient with people and careful when documenting a fix.`,
  },
  {
    id: 'barber',
    title: 'Barber',
    category: 'Non-tech',
    preview: 'Shop-floor service, appointment routines, and customer care.',
    buildText: (candidateName, location) => `Name: ${candidateName}
Location: ${location}
Education: Completed a fictional barbering apprenticeship.
Work: Delivered sample haircut services and kept a tidy, prepared workstation.
Skills: Barbering, appointment management, customer service
Character: Listens carefully and keeps a calm, welcoming shop.`,
  },
  {
    id: 'primary-school-teacher',
    title: 'Primary school teacher',
    category: 'Non-tech',
    preview: 'Lesson planning, classroom routines, and learner support.',
    buildText: (candidateName, location) => `Name: ${candidateName}
Location: ${location}
Education: Completed a fictional primary education teaching programme.
Work: Prepared sample literacy lessons and supported pupils through small-group practice.
Skills: Lesson planning, classroom support, literacy
Character: Patient, organised, and encouraging with learners.`,
  },
]
