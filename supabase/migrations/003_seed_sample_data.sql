-- Vouch sample data. FICTIONAL people, jobs and cards only. Mirrors src/lib/seed.ts.
-- Re-runnable: every insert skips rows that already exist.

-- Profiles
INSERT INTO profiles (id, slug, full_name, headline, location, bio, avatar_initials) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'tunde-ade', 'Tunde Ade', 'Business Operations & Frontend Developer', 'Ilorin, Kwara', 'Graduate passionate about operations and technology. Looking for opportunities to apply analytical and technical skills in a growth-focused environment.', 'TA'),
('550e8400-e29b-41d4-a716-446655440002', 'amina-bello', 'Amina Bello', 'Full-Stack Developer & UI Designer', 'Ilorin, Kwara', 'Developer with a keen eye for design and user experience. Experienced in building scalable web applications.', 'AB'),
('550e8400-e29b-41d4-a716-446655440003', 'chidi-okafor', 'Chidi Okafor', 'Data Analyst & Business Intelligence', 'Offa, Kwara', 'Analytical thinker with strong Excel and Python skills. Passionate about turning data into actionable insights.', 'CO')
ON CONFLICT (id) DO NOTHING;

-- Wallet items
INSERT INTO wallet_items (id, profile_id, kind, title, organization, summary, proof_url, created_at) VALUES
('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'project', 'Campus Event Management Dashboard', 'University of Ilorin Student Union', 'Built a web dashboard to track 50+ campus events, reducing no-shows by 30% through automated reminders.', NULL, '2024-08-15T10:00:00Z'),
('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'project', 'Local Business Inventory Tracker', 'Freelance Project', 'Created an Excel-based inventory system for a local retail shop, tracking 200+ products with automated reorder alerts.', NULL, '2024-06-20T10:00:00Z'),
('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', 'project', 'Community Health Data Visualizer', 'Hackathon Project', 'Developed interactive charts to visualize health metrics for a community clinic, used by 5 health workers.', NULL, '2024-04-10T10:00:00Z'),
('660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440001', 'endorsement', 'Reliable Team Player', 'Dr. Fatima Yusuf, University Supervisor', 'Tunde consistently delivered quality work on time and showed strong problem-solving skills during our research project.', NULL, '2024-07-01T10:00:00Z'),
('660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440001', 'endorsement', 'Quick Learner with Great Attention to Detail', 'Musa Ibrahim, Small Business Owner', 'Tunde built our inventory system from scratch and trained our staff. Very organized and professional.', NULL, '2024-06-25T10:00:00Z'),
('660e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440002', 'project', 'E-commerce Platform Redesign', 'Tech Startup Internship', 'Redesigned checkout flow, reducing cart abandonment by 25%. Built with React and Tailwind CSS.', NULL, '2024-05-10T10:00:00Z'),
('660e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440003', 'project', 'Sales Analytics Dashboard', 'Freelance Project', 'Built Excel dashboards with pivot tables and Power Query to analyze 10K+ sales transactions.', NULL, '2024-07-15T10:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- Skill verifications (sample cards)
INSERT INTO skill_verifications (id, profile_id, skill_name, lab_prompt, user_submission, defense_qa_json, telemetry_json, score, status, verified_at) VALUES
('770e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'JavaScript Bug Fix', 'Fix the broken form validation that allows empty email submissions.', 'Added email.trim().length check and proper regex validation for email format.',
 '[{"id":"q1","question":"Why did you use trim() before checking the length?","answer":"To handle cases where users submit only whitespace, which would pass a simple length check but is still invalid.","mustMention":"whitespace"},{"id":"q2","question":"What edge case does your regex handle that a simple @ check would miss?","answer":"The regex validates proper email structure with a domain and TLD, catching malformed addresses like \"test@\" or \"test@domain\".","mustMention":"domain"}]'::jsonb,
 '{"tabExits":0,"blurs":1,"fullscreenExits":0,"pasteAttempts":0,"extendedScreen":false,"stageDemoMode":false}'::jsonb, 92, 'VERIFIED', '2024-09-10T14:30:00Z'),
('770e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 'JavaScript Bug Fix', 'Fix the broken array filter that returns undefined items.', 'Changed filter logic to properly check for null and undefined values using strict equality.',
 '[{"id":"q1","question":"Why did you use strict equality instead of loose equality?","answer":"Strict equality prevents type coercion issues, like treating 0 or empty string as falsy when they might be valid values."},{"id":"q2","question":"What would happen if you only checked for null?","answer":"Undefined values would still pass through the filter and cause runtime errors downstream."}]'::jsonb,
 '{"tabExits":0,"blurs":0,"fullscreenExits":0,"pasteAttempts":0,"extendedScreen":false,"stageDemoMode":false}'::jsonb, 95, 'VERIFIED', '2024-09-05T10:15:00Z'),
('770e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', 'Business Operations (Excel)', 'Create a formula to calculate the reorder point for inventory items.', 'Used =IF(A2<B2*C2, "REORDER", "OK") where A2 is current stock, B2 is daily usage, C2 is lead time days.',
 '[{"id":"q1","question":"Why multiply daily usage by lead time?","answer":"To calculate how much inventory will be consumed during the time it takes to receive a new order."},{"id":"q2","question":"What happens if lead time is zero?","answer":"The formula would only check if current stock is below zero, which works for instant delivery scenarios."}]'::jsonb,
 '{"tabExits":0,"blurs":2,"fullscreenExits":0,"pasteAttempts":0,"extendedScreen":false,"stageDemoMode":false}'::jsonb, 88, 'VERIFIED', '2024-09-12T16:45:00Z'),
('770e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440003', 'Business Operations (Excel)', 'Build a pivot table to summarize quarterly sales by region.', 'Created pivot table with Region in rows, Quarter in columns, and Sum of Sales in values area.',
 '[{"id":"q1","question":"Why use Sum instead of Average for sales values?","answer":"Because we want total revenue per region per quarter, not the average transaction size."},{"id":"q2","question":"How would you filter to show only Q1 and Q2?","answer":"Use the column filter dropdown to uncheck Q3 and Q4, or use a report filter/slicer."}]'::jsonb,
 '{"tabExits":0,"blurs":0,"fullscreenExits":0,"pasteAttempts":0,"extendedScreen":false,"stageDemoMode":false}'::jsonb, 90, 'VERIFIED', '2024-09-08T11:20:00Z')
ON CONFLICT (id) DO NOTHING;

-- Jobs
INSERT INTO jobs (id, company_name, title, location, required_skills_json, summary) VALUES
('880e8400-e29b-41d4-a716-446655440001', 'Ilorin SME Solutions', 'Operations Assistant', 'Ilorin, Kwara', '["Business Operations (Excel)", "JavaScript Bug Fix", "Communication"]'::jsonb, 'Join a growing SME to manage daily operations, inventory tracking, and customer data. Must be proficient in Excel and comfortable with basic web tools.'),
('880e8400-e29b-41d4-a716-446655440002', 'TechHub Kwara', 'Junior Frontend Developer', 'Ilorin, Kwara', '["JavaScript Bug Fix", "React", "UI Design"]'::jsonb, 'Build modern web applications for local businesses. Work with a small team on client projects. Strong debugging skills required.'),
('880e8400-e29b-41d4-a716-446655440003', 'Offa Logistics Co.', 'Data & Operations Analyst', 'Offa, Kwara', '["Business Operations (Excel)", "Data Analysis", "SQL"]'::jsonb, 'Analyze logistics data, create reports, and optimize delivery routes. Advanced Excel skills essential. SQL knowledge a plus.')
ON CONFLICT (id) DO NOTHING;
