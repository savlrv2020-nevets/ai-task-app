AI Task App - Tools & Tech Stack

Date: March 2026

---

## MVP TECH STACK

### Frontend (Mobile App)

**Option A: React Native (Recommended)**
- One codebase for iOS + Android
- Expo for fast dev/deploy
- Tools: TypeScript, Tailwind CSS, Expo Router

**Option B: Flutter**
- Faster UI performance
- Tools: Dart, Flutter widgets

**Option C: SwiftUI (iOS only)**
- If starting iOS-only
- Faster native feel

---

### Backend

**Option A: Supabase (Recommended for MVP)**
- PostgreSQL database
- Auth built-in
- Real-time subscriptions
- Edge functions for AI logic
- Free tier: generous

**Option B: Firebase**
- Easy auth
- Firestore for real-time
- Cloud Functions

**Option C: Node.js + Prisma + PostgreSQL**
- More control
- Vercel/Railway hosting

---

### AI/ML

**Calendar Integration:**
- Google Calendar API
- Apple Calendar API (iOS)
- Microsoft Graph API (Outlook)

**AI Processing:**
- OpenAI API (GPT-4) for natural language parsing
- Or: Claude API
- Or: Local LLM (for privacy)

**Optional AI Tools:**
- Vercel AI SDK (streaming)
- LangChain (if complex workflows)

---

## DESIGN & UI TOOLS

**Design:**
- Figma (design mockups)
- Or: Canva (quick wireframes)

**Icons:**
- Lucide Icons (free, React Native compatible)
- Heroicons
- Expo Vector Icons

**Fonts:**
- Inter (Google Fonts)
- Or: SF Pro (iOS native)

---

## DEVELOPMENT TOOLS

**Code Management:**
- GitHub (repo + CI/CD)
- GitHub Actions (auto-deploy)

**Hosting:**
- Vercel (frontend + edge functions)
- Or: Railway (backend)
- Or: Render

**Monitoring:**
- Sentry (error tracking)
- Mixpanel or Amplitude (analytics)

---

## INTEGRATIONS

**Calendar APIs:**
- Google Calendar API (Google Cloud Console)
- Apple EventKit (native iOS)
- Microsoft Graph API (Outlook)

**Optional V2:**
- Notion API
- Slack API
- Zapier webhooks

---

## LAUNCH & MARKETING TOOLS

**Landing Page:**
- Carrd (fast, cheap)
- Or: Framer Pages
- Or: Custom Next.js + Tailwind

**Waitlist:**
- Typeform (free)
- Or: ConvertKit (email capture)
- Or: Supabase + custom form

**Analytics:**
- Google Analytics 4
- PostHog (product analytics, free tier)

**Product Launch:**
- Product Hunt submission
- Buffer (social scheduling)
- Loom (demo videos)

---

## REQUIRED ACCOUNTS

| Tool | Purpose | Cost |
|------|---------|------|
| GitHub | Code repo | Free |
| Vercel | Hosting | Free tier |
| Supabase | Database + Auth | Free tier |
| OpenAI | AI processing | Pay per use |
| Google Cloud | Calendar API | Free tier |
| Figma | Design | Free tier |
| Carrd | Landing page | $19/year |
| Typeform | Waitlist | Free |
| Sentry | Error tracking | Free tier |
| Amplitude | Analytics | Free tier |

---

## RECOMMENDED MVP STACK (Specific)

1. **Frontend:** React Native + Expo
2. **Backend:** Supabase (DB + Auth)
3. **AI:** OpenAI API (GPT-4o for parsing)
4. **Calendar:** Google Calendar API
5. **Hosting:** Vercel
6. **Design:** Figma
7. **Landing:** Carrd

**Estimated MVP Cost:** $50-100/month (mostly AI API)

---

## SKILLS NEEDED

**Must-have:**
- React Native / Mobile dev
- API integration
- Basic database design

**Nice-to-have:**
- AI/LLM prompt engineering
- UI/UX design
- Animation (Framer Motion)

---

## STEP-BY-STEP BUILD ORDER

1. Set up Supabase project
2. Design DB schema (tasks, users, settings)
3. Build auth flow
4. Create task CRUD (add, edit, delete, complete)
5. Integrate Google Calendar API
6. Build AI scheduling logic (GPT prompt)
7. Create Focus Queue view
8. Add natural language input
9. Polish UI/UX
10. Build + deploy

---

## ALTERNATIVE: NO-CODE / LOW-CODE

If you want faster MVP:

- **FlutterFlow** (visual React Native)
- **Bubble** (full web app)
- **Glide** (simple mobile app from Sheets)
- **Softr** (Airtable + frontend)

But: AI scheduling is harder to implement in no-code.

---

## CONCLUSION

For an AI task app, custom dev (React Native + Supabase) is the move. No-code won't give you the AI scheduling magic.

**Budget estimate:** $0 to start (free tiers), then $50-100/month as you scale.
