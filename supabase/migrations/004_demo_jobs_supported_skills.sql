UPDATE jobs
SET required_skills_json = '["Business Operations (Excel)", "JavaScript Bug Fix"]'::jsonb
WHERE id = '880e8400-e29b-41d4-a716-446655440001';

UPDATE jobs
SET required_skills_json = '["JavaScript Bug Fix"]'::jsonb
WHERE id = '880e8400-e29b-41d4-a716-446655440002';

UPDATE jobs
SET required_skills_json = '["Business Operations (Excel)"]'::jsonb
WHERE id = '880e8400-e29b-41d4-a716-446655440003';
