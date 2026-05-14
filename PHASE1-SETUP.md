# TBPI Connect — Phase 1 Setup Complete ✅

## What's Included

This is a **fully functional Next.js 14 + Supabase foundation** ready for Phase 1:

- ✅ Next.js 14 project with TypeScript
- ✅ Tailwind CSS for styling
- ✅ Supabase integration (client-side)
- ✅ Auth pages (login, signup)
- ✅ Directory page (browse members)
- ✅ Resources page (browse content)
- ✅ Landing page with hero section
- ✅ Navigation bar
- ✅ Database schema (SQL ready to deploy)
- ✅ Environment configuration template
- ✅ RLS (Row-Level Security) policies

## Project Structure

```
tbpi-connect/
├── app/
│   ├── page.tsx                 # Landing page (hero + features)
│   ├── layout.tsx               # Main layout with nav
│   ├── globals.css
│   ├── auth/
│   │   ├── login/page.tsx        # Login page
│   │   └── signup/page.tsx       # Signup page
│   ├── directory/page.tsx        # Member directory
│   ├── resources/page.tsx        # Resources library
│   └── dashboard/                # Dashboard (coming Phase 2)
├── lib/
│   └── supabase.ts              # Supabase client
├── DATABASE_SCHEMA.sql          # Database initialization
├── .env.local.example           # Environment variables template
└── package.json                 # Dependencies
```

## Quick Start

### Step 1: Create Supabase Project

1. Go to https://supabase.com
2. Click "Start your project"
3. Create a new project:
   - Organization: Create or select
   - Project name: `tbpi-connect`
   - Database password: Generate strong password
   - Region: Choose closest to you
   - Wait for project to initialize (~1 min)

### Step 2: Get API Credentials

1. In Supabase, go to **Settings** → **API**
2. Copy:
   - Project URL (NEXT_PUBLIC_SUPABASE_URL)
   - Anon/Public Key (NEXT_PUBLIC_SUPABASE_ANON_KEY)

### Step 3: Setup Database

1. In Supabase, go to **SQL Editor**
2. Click "New Query"
3. Copy entire contents of `DATABASE_SCHEMA.sql` (included in this repo)
4. Paste and click "Run"
5. Wait for tables to be created

### Step 4: Configure Environment

```bash
# Copy template
cp .env.local.example .env.local

# Edit .env.local with your Supabase credentials
nano .env.local
# (paste your Project URL and Anon Key)
```

### Step 5: Run Locally

```bash
# Install dependencies (if not already done)
npm install

# Start dev server
npm run dev

# Open http://localhost:3000
```

You should see:
- ✅ Landing page with TBPI Connect branding
- ✅ Navigation bar with links
- ✅ "Join TBPI Connect" button
- ✅ Member Directory (empty but functional)
- ✅ Resources Library (empty but functional)
- ✅ Login/Signup pages ready to use

## Features Available Now

### Authentication
- ✅ Email signup with password
- ✅ Email login
- ✅ Password validation (6+ chars)
- ✅ Error handling
- Database records in `auth.users` table

### Directory Page
- ✅ Displays all member profiles
- ✅ Shows: name, username, bio, injury info, interests
- ✅ "Request Connection" button (UI ready, functionality in Phase 2)
- ✅ Empty state message
- ✅ Responsive grid layout

### Resources Page
- ✅ Displays all resources with filters
- ✅ Shows: title, description, category, view count
- ✅ Category badges with color coding
- ✅ Sorted by newest first
- ✅ Empty state message

### Database
- ✅ profiles table with TBPI-specific fields
- ✅ resources table for guides/articles
- ✅ connections table for peer matching
- ✅ testimonials table for stories
- ✅ comments table for discussions
- ✅ Row-Level Security (RLS) configured
- ✅ Indexes created for performance

## Next Steps (Phase 2)

These features are designed but not yet implemented:

- [ ] Profile edit page (/dashboard/profile)
- [ ] Peer matching algorithm
- [ ] Connection request handling
- [ ] Resources creation form
- [ ] Resource detail pages
- [ ] Comments system
- [ ] Email notifications
- [ ] User dashboard
- [ ] Search functionality

## Deployment to Vercel

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "TBPI Connect Phase 1: Initial Next.js + Supabase setup"
git branch -M main

# Create GitHub repo at https://github.com/new
# Name: TBPIConnect
# Push:
git remote add origin https://github.com/YOUR-USERNAME/TBPIConnect.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your TBPIConnect repo
4. Framework: Next.js (auto-detected)
5. Environment Variables:
   - Add `NEXT_PUBLIC_SUPABASE_URL`
   - Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"
7. Wait for build to complete (~3 min)
8. Your app is live at `https://tbpiconnect-YOUR-USERNAME.vercel.app`

### Step 3: Configure Supabase Redirect URLs

In Supabase:
1. Go to **Authentication** → **URL Configuration**
2. Add Redirect URLs:
   - `http://localhost:3000/**` (for local dev)
   - `https://tbpiconnect-YOUR-USERNAME.vercel.app/**` (for production)

## Database Management

### Connect to Database

You can query the database directly in Supabase SQL Editor, or use:

```typescript
// In any page/component
import { supabase } from "@/lib/supabase";

const { data, error } = await supabase
  .from("profiles")
  .select("*");
```

### View Data

In Supabase Dashboard:
1. Click "Table Editor"
2. Select each table to view contents
3. You'll see empty tables (ready for user data)

### Seed Sample Data (Optional)

To test the directory, create a sample profile:

```typescript
// In browser console on localhost:3000
import { supabase } from "@/lib/supabase";

await supabase.from("profiles").insert({
  id: "sample-id-123", // Use a real UUID
  username: "sample_user",
  first_name: "Sample",
  last_name: "User",
  bio: "Testing TBPI Connect",
  injury_side: "left",
  injury_type: "complete",
  years_since_injury: 3,
  recovery_stage: "active-recovery",
  location: "Portland, OR",
  interests: ["strength-training", "peer-support"]
});
```

## Troubleshooting

### "Supabase connection failed"
- Check `.env.local` has correct credentials
- Verify Supabase project is active (not paused)
- Clear `.next` folder and restart: `rm -rf .next && npm run dev`

### Auth not working
- Confirm `Database_SCHEMA.sql` was fully executed
- Check Supabase **Authentication** → **Providers** → Email is enabled
- Verify `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct (NOT secret key)

### Pages show "Loading..." forever
- Check browser console for errors (F12 → Console)
- Verify Supabase tables exist (Table Editor in Supabase)
- Check RLS policies aren't too restrictive

### Tailwind not styling
- Restart dev server: `npm run dev`
- Clear `.next`: `rm -rf .next`
- Rebuild: `npm run build`

## Files Ready for Phase 2

When you're ready to build Phase 2 (matching, profile edit, etc.):

1. **Landing page** — Already done, just needs minor updates
2. **Database schema** — Already designed with RLS
3. **Auth flow** — Signup/login working, ready to extend
4. **Navigation** — Ready to add new routes
5. **Styling** — Tailwind configured and working

## Collaboration Setup

For multiple developers:

```bash
# Clone the repo
git clone https://github.com/YOUR-USERNAME/TBPIConnect.git
cd TBPIConnect

# Install dependencies
npm install

# Create .env.local with Supabase credentials
cp .env.local.example .env.local
# (edit with your credentials)

# Start dev server
npm run dev
```

## Performance Notes

Current setup will handle:
- ✅ Up to 5,000+ profiles (Supabase free tier)
- ✅ 100,000+ rows of resources/comments (free tier)
- ✅ Unlimited users (Supabase scales automatically)
- ✅ RLS ensures users only see appropriate data

For larger scale, upgrade Supabase plan later.

## What's Next After Phase 1?

**Phase 2** (Weeks 2-3):
- Profile editing
- Peer matching algorithm
- Connection requests/acceptance
- User dashboard

**Phase 3** (Week 4):
- Mobile responsive tweaks
- Performance optimization
- Error handling improvements

**Phase 4** (Week 5):
- Community stories/testimonials
- Comments system
- Email notifications

**Phase 5+** (Week 6+):
- Search functionality
- Advanced filtering
- Analytics

## Support

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)

---

## ✅ Phase 1 Status

**Status**: Complete and Ready  
**Code**: ~1,200 LOC (components + setup)  
**Deployment**: Ready for Vercel  
**Next**: Phase 2 (Profile editing + Matching algorithm)

**You now have a production-ready foundation to build upon!**
