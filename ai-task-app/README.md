# AI Task App

Your personal AI productivity coach - React + Node.js web app.

## Features

- **Focus Queue** - AI recommends top 3-5 tasks for today
- **Smart Scheduling** - Auto-schedules based on priority
- **Natural Language** - Type "Write report by Friday" and AI parses it
- **Dark Mode UI** - Beautiful dark theme

## Tech Stack

- **Frontend:** Next.js 14 (React), TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes, Supabase
- **AI:** OpenAI API (GPT-4)
- **Database:** Supabase (PostgreSQL)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Add your API keys:
- **Supabase:** Create at supabase.com
- **OpenAI:** Get at platform.openai.com (optional - works without)

### 3. Set Up Database

Run this SQL in Supabase SQL Editor:

```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  userId UUID REFERENCES auth.users(id),
  title TEXT NOT NULL,
  description TEXT,
  duration INTEGER DEFAULT 30,
  priority TEXT DEFAULT 'medium',
  status TEXT DEFAULT 'pending',
  scheduledTime TIMESTAMP,
  completedAt TIMESTAMP,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can see own tasks" ON tasks 
  FOR SELECT USING (auth.uid() = userId);
CREATE POLICY "Users can create tasks" ON tasks 
  FOR INSERT WITH CHECK (auth.uid() = userId);
CREATE POLICY "Users can update own tasks" ON tasks 
  FOR UPDATE USING (auth.uid() = userId);
CREATE POLICY "Users can delete own tasks" ON tasks 
  FOR DELETE USING (auth.uid() = userId);
```

### 4. Run the App

```bash
npm run dev
```

Open http://localhost:3000

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Login page
│   ├── dashboard/        # Main app with tabs
│   └── layout.tsx        # Root layout
├── components/
│   ├── FocusQueue.tsx    # AI-suggested tasks
│   ├── TaskList.tsx     # All tasks
│   ├── AddTask.tsx      # Add task with AI
│   └── Settings.tsx     # Settings
├── services/
│   ├── supabase.ts      # Database
│   └── aiScheduler.ts   # AI logic
└── types/
    └── index.ts         # TypeScript types
```

## Demo

Click "Try Demo" on login page to test without authentication.

## Cost

- Free tier: $0
- With AI: ~$20-50/month (OpenAI)
