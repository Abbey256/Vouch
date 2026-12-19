// Seed data for Vouch MVP demo
// Sample data ONLY - no real names, emails, NINs or certificates

import type { Profile, WalletItem, SkillVerification, Job, LabTemplate } from './types';

// ============================================================================
// PROFILES (12 fictional candidates)
// ============================================================================

export const profiles: Profile[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    slug: 'tunde-ade',
    full_name: 'Tunde Ade',
    headline: 'Business Operations & Frontend Developer',
    location: 'Ilorin, Kwara',
    bio: 'Graduate passionate about operations and technology. Looking for opportunities to apply analytical and technical skills in a growth-focused environment.',
    avatar_initials: 'TA',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    slug: 'amina-bello',
    full_name: 'Amina Bello',
    headline: 'Full-Stack Developer & UI Designer',
    location: 'Ilorin, Kwara',
    bio: 'Developer with a keen eye for design and user experience. Experienced in building scalable web applications.',
    avatar_initials: 'AB',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    slug: 'chidi-okafor',
    full_name: 'Chidi Okafor',
    headline: 'Data Analyst & Business Intelligence',
    location: 'Offa, Kwara',
    bio: 'Analytical thinker with strong Excel and Python skills. Passionate about turning data into actionable insights.',
    avatar_initials: 'CO',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    slug: 'bisi-adeyemi',
    full_name: 'Bisi Adeyemi',
    headline: 'Operations Coordinator',
    location: 'Ilorin, Kwara',
    bio: 'Coordinates stock, suppliers and daily reports for a small retail team. Comfortable with spreadsheets and basic web tools.',
    avatar_initials: 'BA',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    slug: 'kemi-salawu',
    full_name: 'Kemi Salawu',
    headline: 'Junior Web Developer',
    location: 'Ilorin, Kwara',
    bio: 'Builds and fixes small websites for local shops. Enjoys tracking down bugs and explaining what went wrong.',
    avatar_initials: 'KS',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440006',
    slug: 'eniola-ajayi',
    full_name: 'Eniola Ajayi',
    headline: 'Barber and Shop Manager',
    location: 'Ilorin, Kwara',
    bio: 'Runs a sample barbershop schedule and tracks supplies for a small team.',
    avatar_initials: 'EA',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440007',
    slug: 'kafilat-raji',
    full_name: 'Kafilat Raji',
    headline: 'Primary School Teacher',
    location: 'Offa, Kwara',
    bio: 'Plans classroom activities and keeps simple attendance and progress records.',
    avatar_initials: 'KR',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440008',
    slug: 'daniel-ojo',
    full_name: 'Daniel Ojo',
    headline: 'Sales Associate',
    location: 'Ilorin, Kwara',
    bio: 'Supports customers and prepares sample weekly sales summaries.',
    avatar_initials: 'DO',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440009',
    slug: 'rukayat-bello',
    full_name: 'Rukayat Bello',
    headline: 'IT Support Assistant',
    location: 'Omu-Aran, Kwara',
    bio: 'Helps a sample small-business team document device issues and practical fixes.',
    avatar_initials: 'RB',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440010',
    slug: 'joseph-adebayo',
    full_name: 'Joseph Adebayo',
    headline: 'Data Analyst',
    location: 'Ilorin, Kwara',
    bio: 'Builds sample spreadsheet reports and checks data before sharing results.',
    avatar_initials: 'JA',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440011',
    slug: 'fadeke-ali',
    full_name: 'Fadeke Ali',
    headline: 'Primary School Teacher',
    location: 'Lafiagi, Kwara',
    bio: 'Creates lesson plans and organizes sample learner progress records.',
    avatar_initials: 'FA',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440012',
    slug: 'ayo-lawal',
    full_name: 'Ayo Lawal',
    headline: 'Barber and Customer Service Assistant',
    location: 'Jebba, Kwara',
    bio: 'Coordinates sample appointments and helps keep a neighborhood shop organized.',
    avatar_initials: 'AL',
  },
];

// ============================================================================
// WALLET ITEMS (claimed sample projects, education, and endorsements)
// ============================================================================

export const walletItems: WalletItem[] = [
  // Tunde's projects
  {
    id: '660e8400-e29b-41d4-a716-446655440001',
    profile_id: '550e8400-e29b-41d4-a716-446655440001',
    kind: 'project',
    title: 'Campus Event Management Dashboard',
    organization: 'University of Ilorin Student Union',
    summary: 'Built a web dashboard to track 50+ campus events, reducing no-shows by 30% through automated reminders.',
    proof_url: null,
    created_at: '2024-08-15T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440002',
    profile_id: '550e8400-e29b-41d4-a716-446655440001',
    kind: 'project',
    title: 'Local Business Inventory Tracker',
    organization: 'Freelance Project',
    summary: 'Created an Excel-based inventory system for a local retail shop, tracking 200+ products with automated reorder alerts.',
    proof_url: null,
    created_at: '2024-06-20T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440003',
    profile_id: '550e8400-e29b-41d4-a716-446655440001',
    kind: 'project',
    title: 'Community Health Data Visualizer',
    organization: 'Hackathon Project',
    summary: 'Developed interactive charts to visualize health metrics for a community clinic, used by 5 health workers.',
    proof_url: null,
    created_at: '2024-04-10T10:00:00Z',
  },
  // Tunde's endorsements
  {
    id: '660e8400-e29b-41d4-a716-446655440004',
    profile_id: '550e8400-e29b-41d4-a716-446655440001',
    kind: 'endorsement',
    title: 'Reliable Team Player',
    organization: 'Dr. Fatima Yusuf, University Supervisor',
    summary: 'Tunde consistently delivered quality work on time and showed strong problem-solving skills during our research project.',
    proof_url: null,
    created_at: '2024-07-01T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440005',
    profile_id: '550e8400-e29b-41d4-a716-446655440001',
    kind: 'endorsement',
    title: 'Quick Learner with Great Attention to Detail',
    organization: 'Musa Ibrahim, Small Business Owner',
    summary: 'Tunde built our inventory system from scratch and trained our staff. Very organized and professional.',
    proof_url: null,
    created_at: '2024-06-25T10:00:00Z',
  },
  // Amina's items
  {
    id: '660e8400-e29b-41d4-a716-446655440006',
    profile_id: '550e8400-e29b-41d4-a716-446655440002',
    kind: 'project',
    title: 'E-commerce Platform Redesign',
    organization: 'Tech Startup Internship',
    summary: 'Redesigned checkout flow, reducing cart abandonment by 25%. Built with React and Tailwind CSS.',
    proof_url: null,
    created_at: '2024-05-10T10:00:00Z',
  },
  // Chidi's items
  {
    id: '660e8400-e29b-41d4-a716-446655440007',
    profile_id: '550e8400-e29b-41d4-a716-446655440003',
    kind: 'project',
    title: 'Sales Analytics Dashboard',
    organization: 'Freelance Project',
    summary: 'Built Excel dashboards with pivot tables and Power Query to analyze 10K+ sales transactions.',
    proof_url: null,
    created_at: '2024-07-15T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440008',
    profile_id: '550e8400-e29b-41d4-a716-446655440006',
    kind: 'project',
    title: 'Sample Appointment and Stock Sheet',
    organization: 'Sample Barbershop',
    summary: 'Organized a sample appointment list and tracked common shop supplies.',
    proof_url: null,
    created_at: '2026-10-10T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440009',
    profile_id: '550e8400-e29b-41d4-a716-446655440007',
    kind: 'education',
    title: 'Classroom Lesson Plan Collection',
    organization: 'Sample Teaching Practice',
    summary: 'Prepared sample weekly lesson plans and simple learner progress notes.',
    proof_url: null,
    created_at: '2026-09-10T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440010',
    profile_id: '550e8400-e29b-41d4-a716-446655440008',
    kind: 'endorsement',
    title: 'Helpful with Customer Requests',
    organization: 'Sample Retail Team',
    summary: 'A sample team note recognizing clear communication and reliable shift handovers.',
    proof_url: null,
    created_at: '2026-08-12T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440011',
    profile_id: '550e8400-e29b-41d4-a716-446655440009',
    kind: 'project',
    title: 'Device Troubleshooting Notes',
    organization: 'Sample IT Support Desk',
    summary: 'Kept a sample troubleshooting checklist for common workstation setup issues.',
    proof_url: null,
    created_at: '2026-11-02T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440012',
    profile_id: '550e8400-e29b-41d4-a716-446655440010',
    kind: 'project',
    title: 'Sample Weekly Sales Report',
    organization: 'Sample Logistics Team',
    summary: 'Prepared a spreadsheet summary with totals and a short trend note.',
    proof_url: null,
    created_at: '2026-11-03T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440013',
    profile_id: '550e8400-e29b-41d4-a716-446655440011',
    kind: 'education',
    title: 'Sample Learning Progress Tracker',
    organization: 'Sample Classroom',
    summary: 'Organized fictional learner progress notes for a weekly review.',
    proof_url: null,
    created_at: '2026-11-07T10:00:00Z',
  },
  {
    id: '660e8400-e29b-41d4-a716-446655440014',
    profile_id: '550e8400-e29b-41d4-a716-446655440012',
    kind: 'endorsement',
    title: 'Consistent and Organized',
    organization: 'Sample Shop Team',
    summary: 'A sample note recognizing consistent appointment records and helpful service.',
    proof_url: null,
    created_at: '2026-11-08T10:00:00Z',
  },
];

// ============================================================================
// SKILL VERIFICATIONS (tunde-ade has 1 verified JavaScript Bug Fix card)
// ============================================================================

// Shared sample answers and a clean integrity log for the two extra candidates below.
const cleanTelemetry = {
  tabExits: 0,
  blurs: 0,
  fullscreenExits: 0,
  pasteAttempts: 0,
  extendedScreen: false,
  stageDemoMode: false,
};

const jsSampleQA = [
  {
    id: 'q1',
    question: 'Why does the loop stop at items.length - 1?',
    answer:
      'Array indexes start at zero, so the last item sits at length minus one. Using <= reads one position past the end and returns undefined.',
  },
  {
    id: 'q2',
    question: 'How did you confirm the fix?',
    answer: 'I ran the cart example with two items and checked the total matched the expected sum.',
  },
];

const excelSampleQA = [
  {
    id: 'q1',
    question: 'Why did the Q1 total miss March?',
    answer: 'The SUM range stopped one row early, so March was left out of the total.',
  },
  {
    id: 'q2',
    question: 'How would you stop this happening next month?',
    answer:
      'Use a range that covers every month row, or convert the data to a table so the range grows with it.',
  },
];

function makeSeedVerification(
  id: string,
  profile_id: string,
  skill_name: SkillVerification['skill_name'],
  score: number,
  status: SkillVerification['status'],
  verified_at: string,
  user_submission: string,
  telemetry_json: SkillVerification['telemetry_json'] = cleanTelemetry,
): SkillVerification {
  const isExcel = skill_name === 'Business Operations (Excel)'

  return {
    id,
    profile_id,
    skill_name,
    lab_prompt: isExcel ? 'Fix Revenue Forecast Formula' : 'Fix Cart Total Calculator',
    user_submission,
    defense_qa_json: (isExcel ? excelSampleQA : jsSampleQA).map((answer) => ({
      ...answer,
    })),
    telemetry_json,
    score,
    status,
    verified_at,
  }
}

export const skillVerifications: SkillVerification[] = [
  {
    id: '770e8400-e29b-41d4-a716-446655440001',
    profile_id: '550e8400-e29b-41d4-a716-446655440001',
    skill_name: 'JavaScript Bug Fix',
    lab_prompt: 'Fix the broken form validation that allows empty email submissions.',
    user_submission: 'Added email.trim().length check and proper regex validation for email format.',
    defense_qa_json: [
      {
        id: 'q1',
        question: 'Why did you use trim() before checking the length?',
        answer: 'To handle cases where users submit only whitespace, which would pass a simple length check but is still invalid.',
        mustMention: 'whitespace',
      },
      {
        id: 'q2',
        question: 'What edge case does your regex handle that a simple @ check would miss?',
        answer: 'The regex validates proper email structure with a domain and TLD, catching malformed addresses like "test@" or "test@domain".',
        mustMention: 'domain',
      },
    ],
    telemetry_json: {
      tabExits: 0,
      blurs: 1,
      fullscreenExits: 0,
      pasteAttempts: 0,
      extendedScreen: false,
      stageDemoMode: false,
    },
    score: 92,
    status: 'VERIFIED',
    verified_at: '2024-09-10T14:30:00Z',
  },
  // Amina has 2 verified skills
  {
    id: '770e8400-e29b-41d4-a716-446655440002',
    profile_id: '550e8400-e29b-41d4-a716-446655440002',
    skill_name: 'JavaScript Bug Fix',
    lab_prompt: 'Fix the broken array filter that returns undefined items.',
    user_submission: 'Changed filter logic to properly check for null and undefined values using strict equality.',
    defense_qa_json: [
      {
        id: 'q1',
        question: 'Why did you use strict equality instead of loose equality?',
        answer: 'Strict equality prevents type coercion issues, like treating 0 or empty string as falsy when they might be valid values.',
      },
      {
        id: 'q2',
        question: 'What would happen if you only checked for null?',
        answer: 'Undefined values would still pass through the filter and cause runtime errors downstream.',
      },
    ],
    telemetry_json: {
      tabExits: 0,
      blurs: 0,
      fullscreenExits: 0,
      pasteAttempts: 0,
      extendedScreen: false,
      stageDemoMode: false,
    },
    score: 95,
    status: 'VERIFIED',
    verified_at: '2024-09-05T10:15:00Z',
  },
  {
    id: '770e8400-e29b-41d4-a716-446655440003',
    profile_id: '550e8400-e29b-41d4-a716-446655440002',
    skill_name: 'Business Operations (Excel)',
    lab_prompt: 'Create a formula to calculate the reorder point for inventory items.',
    user_submission: 'Used =IF(A2<B2*C2, "REORDER", "OK") where A2 is current stock, B2 is daily usage, C2 is lead time days.',
    defense_qa_json: [
      {
        id: 'q1',
        question: 'Why multiply daily usage by lead time?',
        answer: 'To calculate how much inventory will be consumed during the time it takes to receive a new order.',
      },
      {
        id: 'q2',
        question: 'What happens if lead time is zero?',
        answer: 'The formula would only check if current stock is below zero, which works for instant delivery scenarios.',
      },
    ],
    telemetry_json: {
      tabExits: 0,
      blurs: 2,
      fullscreenExits: 0,
      pasteAttempts: 0,
      extendedScreen: false,
      stageDemoMode: false,
    },
    score: 88,
    status: 'VERIFIED',
    verified_at: '2024-09-12T16:45:00Z',
  },
  // Chidi has 1 verified skill
  {
    id: '770e8400-e29b-41d4-a716-446655440004',
    profile_id: '550e8400-e29b-41d4-a716-446655440003',
    skill_name: 'Business Operations (Excel)',
    lab_prompt: 'Build a pivot table to summarize quarterly sales by region.',
    user_submission: 'Created pivot table with Region in rows, Quarter in columns, and Sum of Sales in values area.',
    defense_qa_json: [
      {
        id: 'q1',
        question: 'Why use Sum instead of Average for sales values?',
        answer: 'Because we want total revenue per region per quarter, not the average transaction size.',
      },
      {
        id: 'q2',
        question: 'How would you filter to show only Q1 and Q2?',
        answer: 'Use the column filter dropdown to uncheck Q3 and Q4, or use a report filter/slicer.',
      },
    ],
    telemetry_json: {
      tabExits: 0,
      blurs: 0,
      fullscreenExits: 0,
      pasteAttempts: 0,
      extendedScreen: false,
      stageDemoMode: false,
    },
    score: 90,
    status: 'VERIFIED',
    verified_at: '2024-09-08T11:20:00Z',
  },
  // Bisi and Kemi each hold both skills the Operations Assistant job asks for
  {
    id: '770e8400-e29b-41d4-a716-446655440005',
    profile_id: '550e8400-e29b-41d4-a716-446655440004',
    skill_name: 'JavaScript Bug Fix',
    lab_prompt: 'Fix Cart Total Calculator',
    user_submission: 'Changed the loop condition from i <= items.length to i < items.length so it never reads past the last item.',
    defense_qa_json: jsSampleQA,
    telemetry_json: cleanTelemetry,
    score: 90,
    status: 'VERIFIED',
    verified_at: '2026-12-14T09:10:00Z',
  },
  {
    id: '770e8400-e29b-41d4-a716-446655440006',
    profile_id: '550e8400-e29b-41d4-a716-446655440004',
    skill_name: 'Business Operations (Excel)',
    lab_prompt: 'Fix Revenue Forecast Formula',
    user_submission: 'Changed =SUM(B2:B3) to =SUM(B2:B4) so the Q1 total includes March.',
    defense_qa_json: excelSampleQA,
    telemetry_json: cleanTelemetry,
    score: 86,
    status: 'VERIFIED',
    verified_at: '2026-12-14T09:40:00Z',
  },
  {
    id: '770e8400-e29b-41d4-a716-446655440007',
    profile_id: '550e8400-e29b-41d4-a716-446655440005',
    skill_name: 'JavaScript Bug Fix',
    lab_prompt: 'Fix Cart Total Calculator',
    user_submission: 'The loop used <=, which reads one item past the end. I switched it to < and re-ran the example cart.',
    defense_qa_json: jsSampleQA,
    telemetry_json: cleanTelemetry,
    score: 84,
    status: 'VERIFIED',
    verified_at: '2026-12-15T11:00:00Z',
  },
  {
    id: '770e8400-e29b-41d4-a716-446655440008',
    profile_id: '550e8400-e29b-41d4-a716-446655440005',
    skill_name: 'Business Operations (Excel)',
    lab_prompt: 'Fix Revenue Forecast Formula',
    user_submission: 'The totals row summed B2:B3 and skipped March. I extended both SUM ranges to row 4.',
    defense_qa_json: excelSampleQA,
    telemetry_json: cleanTelemetry,
    score: 91,
    status: 'VERIFIED',
    verified_at: '2026-12-15T11:30:00Z',
  },
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440009',
    '550e8400-e29b-41d4-a716-446655440006',
    'Business Operations (Excel)',
    89,
    'VERIFIED',
    '2026-12-11T09:10:00Z',
    'Used a SUM range that includes every month and checked the total before sharing the shop report.',
  ),
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440010',
    '550e8400-e29b-41d4-a716-446655440006',
    'JavaScript Bug Fix',
    68,
    'NEEDS_REVIEW',
    '2026-12-11T09:25:00Z',
    'Changed the loop condition and described how I tested the sample appointment page.',
    { ...cleanTelemetry, tabExits: 1 },
  ),
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440011',
    '550e8400-e29b-41d4-a716-446655440007',
    'Business Operations (Excel)',
    94,
    'VERIFIED',
    '2026-12-12T10:00:00Z',
    'Updated a sample attendance total to include every class row and checked it against the register.',
  ),
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440012',
    '550e8400-e29b-41d4-a716-446655440008',
    'Business Operations (Excel)',
    81,
    'VERIFIED',
    '2026-12-13T10:15:00Z',
    'Extended the weekly sales SUM range and compared the result with the daily entries.',
  ),
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440013',
    '550e8400-e29b-41d4-a716-446655440008',
    'JavaScript Bug Fix',
    65,
    'NEEDS_REVIEW',
    '2026-12-13T10:30:00Z',
    'Changed a sample checkout loop and described one test case.',
    { ...cleanTelemetry, tabExits: 1 },
  ),
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440014',
    '550e8400-e29b-41d4-a716-446655440009',
    'JavaScript Bug Fix',
    91,
    'VERIFIED',
    '2026-12-14T11:00:00Z',
    'Changed the loop condition to stop before the array length and tested the sample device list.',
  ),
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440015',
    '550e8400-e29b-41d4-a716-446655440010',
    'Business Operations (Excel)',
    93,
    'VERIFIED',
    '2026-12-15T11:00:00Z',
    'Expanded the sales formula range to cover all source rows and reconciled the final total.',
  ),
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440016',
    '550e8400-e29b-41d4-a716-446655440011',
    'Business Operations (Excel)',
    85,
    'VERIFIED',
    '2026-12-16T09:30:00Z',
    'Fixed a sample class summary formula so it includes each week in the term.',
  ),
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440017',
    '550e8400-e29b-41d4-a716-446655440011',
    'JavaScript Bug Fix',
    66,
    'NEEDS_REVIEW',
    '2026-12-16T09:45:00Z',
    'Adjusted a small sample page loop and explained how I checked the first result.',
    { ...cleanTelemetry, tabExits: 1 },
  ),
  makeSeedVerification(
    '770e8400-e29b-41d4-a716-446655440018',
    '550e8400-e29b-41d4-a716-446655440012',
    'Business Operations (Excel)',
    87,
    'VERIFIED',
    '2026-12-17T14:00:00Z',
    'Extended the sample appointment summary formula to include the newest day.',
  ),
];

// ============================================================================
// JOBS (3 Kwara jobs, including "Operations Assistant – Ilorin SME")
// ============================================================================

export const jobs: Job[] = [
  {
    id: '880e8400-e29b-41d4-a716-446655440001',
    company_name: 'Ilorin SME Solutions',
    title: 'Operations Assistant',
    location: 'Ilorin, Kwara',
    required_skills_json: ['Business Operations (Excel)', 'JavaScript Bug Fix'],
    summary: 'Join a growing SME to manage daily operations, inventory tracking, and customer data. Must be proficient in Excel and comfortable with basic web tools.',
  },
  {
    id: '880e8400-e29b-41d4-a716-446655440002',
    company_name: 'TechHub Kwara',
    title: 'Junior Frontend Developer',
    location: 'Ilorin, Kwara',
    required_skills_json: ['JavaScript Bug Fix'],
    summary: 'Build modern web applications for local businesses. Work with a small team on client projects. Strong debugging skills required.',
    source: 'web-simulated',
  },
  {
    id: '880e8400-e29b-41d4-a716-446655440003',
    company_name: 'Offa Logistics Co.',
    title: 'Data & Operations Analyst',
    location: 'Offa, Kwara',
    required_skills_json: ['Business Operations (Excel)'],
    summary: 'Analyze logistics data, create reports, and optimize delivery routes. Advanced Excel skills essential. SQL knowledge a plus.',
    source: 'web-simulated',
  },
];

// ============================================================================
// LAB TEMPLATES (2 skill categories with rubrics)
// ============================================================================

export const labTemplates: LabTemplate[] = [
  {
    skillName: 'Business Operations (Excel)',
    taskTitle: 'Fix Inventory Reorder Alert Formula',
    scenario: 'A local pharmacy needs to track when medicines are running low. Their Excel sheet has a broken reorder alert formula that shows "REORDER" for items that still have plenty of stock.',
    brokenArtifact: `Current Formula in Cell D2: =IF(B2<10, "REORDER", "OK")
    
Columns:
A: Medicine Name
B: Current Stock (units)
C: Daily Usage Rate (units/day)
D: Reorder Alert (formula result)

Problem: The formula only checks if stock is below 10, ignoring how fast each medicine is being used. A medicine with 50 units might need reordering if it's used 20 times per day, while another with 8 units is fine if it's used once per week.

Your task: Write a better formula that considers both current stock AND daily usage rate. Assume a 5-day lead time for new orders.`,
    rubric: [
      'Formula multiplies daily usage by lead time (5 days)',
      'Formula compares current stock to the calculated reorder point',
      'Formula handles edge cases (zero usage, missing data)',
      'Clear logic that could be explained to a non-technical user',
    ],
    expectedConcept: 'reorder point calculation based on consumption rate',
    timeLimit: 180, // 3 minutes
  },
  {
    skillName: 'JavaScript Bug Fix',
    taskTitle: 'Fix Broken Search Filter Function',
    scenario: 'A job board website has a search feature that is not working correctly. Users type a search term, but some valid results are missing while invalid ones appear.',
    brokenArtifact: `function filterJobs(jobs, searchTerm) {
  return jobs.filter(job => {
    return job.title.includes(searchTerm);
  });
}

// Sample data:
const jobs = [
  { title: "Frontend Developer", location: "Lagos" },
  { title: "Frontend Engineer", location: "Abuja" },
  { title: "Backend Developer", location: "Ilorin" }
];

// When user searches "frontend", only the first job appears
// When user searches "Frontend", both frontend jobs should appear

Problem: The search is case-sensitive and only searches the title field. Users expect to find jobs by searching location too, and they shouldn't have to match exact capitalization.

Your task: Fix the filterJobs function to make search case-insensitive and search both title and location fields.`,
    rubric: [
      'Converts search term and job fields to same case (toLowerCase or toUpperCase)',
      'Searches both title and location fields (using OR logic)',
      'Handles empty or undefined search terms gracefully',
      'Maintains original array structure (does not mutate input)',
    ],
    expectedConcept: 'case-insensitive string matching and multi-field search',
    timeLimit: 180, // 3 minutes
  },
];

// ============================================================================
// HELPER: Get profile with full wallet data
// ============================================================================

export function getProfileData(slug: string) {
  const profile = profiles.find(p => p.slug === slug);
  if (!profile) return null;

  return {
    profile,
    walletItems: walletItems.filter(item => item.profile_id === profile.id),
    verifications: skillVerifications.filter(v => v.profile_id === profile.id),
  };
}

// ============================================================================
// HELPER: Check job match for a profile
// ============================================================================

export function checkJobMatch(profileId: string, jobId: string) {
  const job = jobs.find(j => j.id === jobId);
  if (!job) return null;

  const userVerifications = skillVerifications.filter(
    v => v.profile_id === profileId && v.status === 'VERIFIED'
  );
  
  const verifiedSkills = userVerifications.map(v => v.skill_name);
  const requiredSkills = job.required_skills_json;
  
  const matchedSkills = requiredSkills.filter(skill => 
    verifiedSkills.includes(skill)
  );
  
  const missingSkills = requiredSkills.filter(skill => 
    !verifiedSkills.includes(skill)
  );

  return {
    job,
    matchedCount: matchedSkills.length,
    totalRequired: requiredSkills.length,
    matchedSkills,
    missingSkills,
    canApply: missingSkills.length === 0,
  };
}
