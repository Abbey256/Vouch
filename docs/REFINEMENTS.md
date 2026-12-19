# User Refinement Decisions - Implementation Checklist

## Decisions from User (19 Dec 2026)

1. **Buffer on 3-minute timer**: Yes, start timer only after task has loaded ✅
2. **Card swipe gestures**: Yes, let there be swipe and expanding ⏳
3. **Copy-link feedback**: "Copied" text is enough ✅
4. **"I want this" loading state**: Yes, spinner of Vouch logo animating the V ⏳
5. **Employer sorting**: By match %, then integrity. Nothing else ✅
6. **Remember last skill**: No ✅
7. **More fallback scenarios**: No, keep the 2 skills ✅
8. **AI temperature**: 0.2 for verdicts (consistent results) ⏳
9. **Stage Demo toggle visible**: Hidden. Keyboard shortcut only, no forced pass ⏳
10. **Phone or laptop**: Laptop only for test. Wallet/jobs/employer work on phone ✅
11. **Demo URL**: User will update after deploying ✅
12. **Test order**: Full journey first, then edge cases ✅

## Implementation Tasks

### HIGH PRIORITY (Core UX)
- [ ] Add swipe gestures to CardStack (framer-motion drag)
- [ ] Create Vouch logo V-writing animation spinner component
- [ ] Add spinner to "I want this" button on Jobs page
- [ ] Update AI temperature to 0.2 in all 3 Edge Functions
- [ ] Hide Stage Demo Mode toggle, add keyboard shortcut (Ctrl+Shift+D)
- [ ] Remove forced pass behavior in Stage Demo Mode
- [ ] Start Lab task timer AFTER task loads (not before)

### ALREADY COMPLETE
- ✅ Copy-link feedback (inline "Copied" text)
- ✅ Employer sorting (by match % then integrity)
- ✅ No localStorage for skill selection
- ✅ 2 fallback scenarios only (Excel, JS)
- ✅ Lab laptop-only (mobile block <1024px)
- ✅ Wallet/Jobs/Employer mobile-responsive
- ✅ Full journey test order documented

## Next Actions
1. Implement 7 HIGH PRIORITY refinements
2. Test full demo loop with refinements
3. Push to GitHub
4. Deploy to Vercel
5. Update README with production URL
