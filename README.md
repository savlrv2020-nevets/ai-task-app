# AI Task App - MVP

Your personal AI productivity coach that auto-schedules tasks.

## Features

- **Focus Queue** - AI recommends top 3-5 tasks for today
- **Smart Scheduling** - Auto-blocks time on your calendar
- **Natural Language** - Just type "Write report by Friday" and AI parses it
- **Time Estimation** - AI learns your patterns over time
- **Momentum Tracking** - No-shame reset when you fall off

## Tech Stack

- React Native + Expo
- Supabase (DB + Auth)
- OpenAI API (GPT-4)
- TypeScript

## Getting Started

### 1. Install Dependencies

```bash
cd ai-task-app
npm install
```

### 2. Set Up Environment

Copy `.env.example` to `.env` and add your API keys:

```bash
cp .env.example .env
```

You'll need:
- **Supabase**: Create a project at supabase.com
- **OpenAI**: Get an API key at platform.openai.com

### 3. Set Up Database

Run this SQL in your Supabase SQL Editor:

```sql
-- Tasks table
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  userId UUID REFERENCES auth.users(id),
  title TEXT NOT NULL,
  description TEXT,
  duration INTEGER DEFAULT 30,
  estimatedDuration INTEGER,
  actualDuration INTEGER,
  dueDate TIMESTAMP,
  doneBy TIMESTAMP,
  priority TEXT DEFAULT 'medium',
  status TEXT DEFAULT 'pending',
  scheduledTime TIMESTAMP,
  completedAt TIMESTAMP,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);

-- Settings table
CREATE TABLE settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  userId UUID REFERENCES auth.users(id) UNIQUE,
  theme TEXT DEFAULT 'dark',
  dailyFocusLimit INTEGER DEFAULT 240,
  notifications BOOLEAN DEFAULT true,
  calendarConnected BOOLEAN DEFAULT false
);

-- Enable RLS
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can see own tasks" ON tasks FOR SELECT USING (auth.uid() = userId);
CREATE POLICY "Users can create tasks" ON tasks FOR INSERT WITH CHECK (auth.uid() = userId);
CREATE POLICY "Users can update own tasks" ON tasks FOR UPDATE USING (auth.uid() = userId);
CREATE POLICY "Users can delete own tasks" ON tasks FOR DELETE USING (auth.uid() = userId);
```

### 4. Run the App

```bash
# Start Expo
npm start

# Or run on specific platform
npm run android
npm run ios
```

## Project Structure

```
ai-task-app/
├── app/
│   ├── _layout.tsx       # Root layout
│   ├── login.tsx         # Auth screen
│   └── (tabs)/
│       ├── _layout.tsx   # Tab navigation
│       ├── index.tsx     # Focus Queue
│       ├── tasks.tsx     # All tasks
│       ├── add.tsx       # Add task
│       └── settings.tsx # Settings
├── src/
│   ├── types/            # TypeScript types
│   ├── services/         # API services
│   ├── hooks/           # Custom hooks
│   └── utils/           # Utilities
└── package.json
```

## MVP Features (v1.0)

- [x] User signup/login
- [x] Add tasks (natural language)
- [x] AI parses task details
- [x] Focus Queue (top tasks)
- [x] Mark tasks complete
- [x] Task list with filters
- [x] Basic settings

## V2 Features (Planned)

- [ ] Google Calendar sync
- [ ] Auto-schedule on calendar
- [ ] Notifications
- [ ] Time estimation learning
- [ ] Integrations (Notion, Slack)
- [ ] Teams/collaboration

## Cost

- Free tier: $0
- MVP: $20-50/month (mostly OpenAI)
- Scale: $100+/month

## License

MIT
