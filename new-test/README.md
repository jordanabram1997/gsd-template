# Todo App

A modern todo application built with Next.js 16, TypeScript, Clerk authentication, and PostgreSQL with Drizzle ORM.

## Features

- ✅ User authentication with Clerk
- ✅ Todo CRUD operations (Create, Read, Update, Delete)
- ✅ Due dates for todos
- ✅ Modern UI with shadcn/ui components
- ✅ PostgreSQL database with Drizzle ORM
- ✅ Server Actions for data operations
- ✅ Responsive design with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Authentication**: Clerk
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: React Query
- **Form Handling**: React Hook Form

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database (or Neon for serverless)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd new-test
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Update `.env.local` with your values:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/tododb"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_publishable_key_here"
CLERK_SECRET_KEY="your_secret_key_here"
```

4. Set up Clerk:
   - Go to [Clerk Dashboard](https://dashboard.clerk.com)
   - Create a new application
   - Copy your Publishable Key and Secret Key to `.env.local`
   - Configure your sign-in/sign-up methods

5. Set up database:
```bash
# Generate migration (if you made schema changes)
npm run db:generate

# Run migration
npm run db:migrate
```

6. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The app uses a single `todos` table with the following structure:

```sql
CREATE TABLE "todos" (
  "id" serial PRIMARY KEY NOT NULL,
  "title" text NOT NULL,
  "description" text,
  "completed" boolean DEFAULT false NOT NULL,
  "due_date" timestamp,
  "user_id" varchar(255) NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Clerk provider
│   ├── page.tsx            # Home page (redirects to /todos)
│   └── todos/
│       └── page.tsx        # Main todos page
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── TodoItem.tsx        # Individual todo component
│   ├── TodoForm.tsx        # Add/Edit todo form
│   ├── TodoList.tsx        # Main todo list component
│   └── Providers.tsx       # React Query provider
├── lib/
│   ├── actions.ts          # Server Actions for CRUD
│   ├── db.ts               # Database connection
│   ├── schema.ts           # Drizzle schema
│   └── utils.ts            # Utility functions
└── middleware.ts           # Clerk middleware
```

## Usage

1. Sign up or sign in with Clerk
2. Add new todos with title, description, and due date
3. Mark todos as complete/incomplete
4. Edit existing todos
5. Delete todos you no longer need
6. View all your todos in a clean, organized interface

## Deployment

This app can be deployed to any platform that supports Next.js, such as:

- Vercel (recommended)
- Netlify
- Railway
- Digital Ocean

Make sure to set the environment variables in your deployment platform.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial use.
