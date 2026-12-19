-- Vouch demo access policies. SAMPLE DATA ONLY.
-- The browser uses the publishable (anon) key, so these policies decide what the demo can do:
--   read:   all five tables
--   insert: skill_verifications and applications (a new card, an application)
-- No update or delete is allowed. Do not store real personal data while these policies are in place.
-- Re-runnable: each policy is dropped first.

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallet_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "demo read profiles" ON profiles;
DROP POLICY IF EXISTS "demo read wallet_items" ON wallet_items;
DROP POLICY IF EXISTS "demo read skill_verifications" ON skill_verifications;
DROP POLICY IF EXISTS "demo read jobs" ON jobs;
DROP POLICY IF EXISTS "demo read applications" ON applications;
DROP POLICY IF EXISTS "demo insert skill_verifications" ON skill_verifications;
DROP POLICY IF EXISTS "demo insert applications" ON applications;

CREATE POLICY "demo read profiles" ON profiles FOR SELECT TO anon USING (true);
CREATE POLICY "demo read wallet_items" ON wallet_items FOR SELECT TO anon USING (true);
CREATE POLICY "demo read skill_verifications" ON skill_verifications FOR SELECT TO anon USING (true);
CREATE POLICY "demo read jobs" ON jobs FOR SELECT TO anon USING (true);
CREATE POLICY "demo read applications" ON applications FOR SELECT TO anon USING (true);

CREATE POLICY "demo insert skill_verifications" ON skill_verifications FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "demo insert applications" ON applications FOR INSERT TO anon WITH CHECK (true);
