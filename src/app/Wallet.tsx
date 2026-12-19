import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Link2, MapPin, Briefcase, Award, ArrowLeft, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { CardStack } from '@/components/CardStack';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getProfileBySlug, getWalletItems, getSkillVerifications } from '@/lib/api';
import type { Profile, WalletItem, SkillVerification } from '@/lib/types';

export default function Wallet() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const newCardId = searchParams.get('new');

  const [profile, setProfile] = useState<Profile | null>(null);
  const [verifications, setVerifications] = useState<SkillVerification[]>([]);
  const [walletItems, setWalletItems] = useState<WalletItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (!slug) return;
      
      setLoading(true);
      try {
        const [profileData, verificationsData, itemsData] = await Promise.all([
          getProfileBySlug(slug),
          getProfileBySlug(slug).then(p => p ? getSkillVerifications(p.id) : []),
          getProfileBySlug(slug).then(p => p ? getWalletItems(p.id) : []),
        ]);

        setProfile(profileData);
        setVerifications(verificationsData);
        setWalletItems(itemsData);
      } catch (error) {
        console.error('Failed to load wallet data:', error);
        setLoadError('Unable to load this wallet. Reset the demo and try again.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [slug]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center">
        <div className="text-[#6E6E73] text-base">Loading...</div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center px-4">
        <p className="text-center text-[#B42318]" role="alert">{loadError}</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-[28px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-2">
            Profile not found
          </h1>
          <p className="text-base text-[#6E6E73] mb-8">
            This wallet doesn't exist
          </p>
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-[#0F7B5F] text-base font-medium hover:opacity-80"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const projects = walletItems.filter(item => item.kind === 'project');
  const endorsements = walletItems.filter(item => item.kind === 'endorsement');

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      {/* Glass navigation bar */}
      <nav 
        className="fixed top-0 left-0 right-0 z-50 border-b border-black/[0.08]"
        style={{
          background: 'rgba(255, 255, 255, 0.65)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        }}
      >
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/vouch-mark.png" 
              alt="Vouch" 
              className="h-8 w-8"
            />
            <span className="text-base font-semibold text-[#1D1D1F]">Vouch</span>
          </Link>
          
          <Link 
            to="/jobs"
            className="text-sm font-medium text-[#0F7B5F] hover:opacity-80"
          >
            Browse Jobs
          </Link>
        </div>
      </nav>

      {/* Main content */}
      <main className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-[1100px] mx-auto">
          {/* Profile Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-12"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div 
                  className="w-20 h-20 rounded-full bg-[#0F7B5F] flex items-center justify-center text-white text-[24px] font-semibold shrink-0"
                >
                  {profile.avatar_initials}
                </div>
                
                <div>
                  <h1 className="text-[28px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-1">
                    {profile.full_name}
                  </h1>
                  <p className="text-base text-[#1D1D1F] mb-2">
                    {profile.headline}
                  </p>
                  <div className="flex items-center gap-1.5 text-sm text-[#6E6E73]">
                    <MapPin className="w-4 h-4" strokeWidth={1.5} />
                    <span>{profile.location}</span>
                  </div>
                </div>
              </div>

              {/* Copy link button */}
              <button
                onClick={handleCopyLink}
                className="rounded-full px-4 py-2 text-sm font-medium bg-white border border-black/[0.08] text-[#1D1D1F] hover:bg-black/[0.02] transition-colors flex items-center gap-2 shrink-0"
              >
                {copySuccess ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.5} />
                    Copied
                  </>
                ) : (
                  <>
                    <Link2 className="w-4 h-4" strokeWidth={1.5} />
                    Copy Link
                  </>
                )}
              </button>
            </div>

            {profile.bio && (
              <p className="text-base text-[#6E6E73] max-w-[600px]">
                {profile.bio}
              </p>
            )}
          </motion.div>

          {/* Tabs for Skills / Projects / Endorsements */}
          <Tabs defaultValue="skills" className="w-full">
            <TabsList className="w-full max-w-[500px] mx-auto mb-12 bg-white border border-black/[0.08] rounded-full p-1 h-auto grid grid-cols-3">
              <TabsTrigger 
                value="skills"
                className="rounded-full data-[state=active]:bg-[#0F7B5F] data-[state=active]:text-white text-[#6E6E73] font-medium text-sm py-2"
              >
                Skills
              </TabsTrigger>
              <TabsTrigger 
                value="projects"
                className="rounded-full data-[state=active]:bg-[#0F7B5F] data-[state=active]:text-white text-[#6E6E73] font-medium text-sm py-2"
              >
                Projects
              </TabsTrigger>
              <TabsTrigger 
                value="endorsements"
                className="rounded-full data-[state=active]:bg-[#0F7B5F] data-[state=active]:text-white text-[#6E6E73] font-medium text-sm py-2"
              >
                Endorsements
              </TabsTrigger>
            </TabsList>

            {/* Skills Tab - Card Stack */}
            <TabsContent value="skills" className="mt-0">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                <CardStack 
                  verifications={verifications} 
                  newCardId={newCardId || undefined}
                />
              </motion.div>
            </TabsContent>

            {/* Projects Tab */}
            <TabsContent value="projects" className="mt-0">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="max-w-[700px] mx-auto space-y-4"
              >
                {projects.length === 0 ? (
                  <div className="text-center py-16 text-[#6E6E73]">
                    <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-30" strokeWidth={1.5} />
                    <p className="text-base">No projects yet</p>
                  </div>
                ) : (
                  projects.map(item => (
                    <div 
                      key={item.id}
                      className="bg-white rounded-[18px] p-6 border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#E7F3EF] flex items-center justify-center shrink-0">
                          <Briefcase className="w-5 h-5 text-[#0F7B5F]" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-semibold text-[#1D1D1F] mb-1">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#6E6E73] mb-2">
                            {item.organization}
                          </p>
                          <p className="text-sm text-[#1D1D1F]">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </motion.div>
            </TabsContent>

            {/* Endorsements Tab */}
            <TabsContent value="endorsements" className="mt-0">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="max-w-[700px] mx-auto space-y-4"
              >
                {endorsements.length === 0 ? (
                  <div className="text-center py-16 text-[#6E6E73]">
                    <Award className="w-12 h-12 mx-auto mb-4 opacity-30" strokeWidth={1.5} />
                    <p className="text-base">No endorsements yet</p>
                  </div>
                ) : (
                  endorsements.map(item => (
                    <div 
                      key={item.id}
                      className="bg-white rounded-[18px] p-6 border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#E7F3EF] flex items-center justify-center shrink-0">
                          <Award className="w-5 h-5 text-[#0F7B5F]" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-semibold text-[#1D1D1F] mb-1">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#6E6E73] mb-2">
                            {item.organization}
                          </p>
                          <p className="text-sm text-[#1D1D1F]">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
