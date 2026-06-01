# Maalmo News - Professional Digital News Agency

A complete, production-ready news agency platform with strict editorial controls, role-based access, and comprehensive workflow management.

## 🎯 Overview

Maalmo News is a professional digital newsroom built for international media organizations. It features:

- **Strict Editorial Workflow**: Articles move through IDEA → DRAFT → IN_REVIEW → APPROVED → PUBLISHED states
- **Role-Based Access Control**: Journalist, Editor, Editor-in-Chief, and Admin roles with enforced permissions
- **Publishing Authority**: Only Editor-in-Chief can publish articles
- **Complete Audit Trail**: Every editorial action is logged
- **Bilingual Support**: Somali and English content
- **Professional CMS**: Secure editorial dashboard at `/cms`
- **Public Website**: Editorial-style layout with category pages, search, and language switching

## 🏗️ Architecture

### Backend (NestJS)
- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL (Neon Serverless compatible)
- **ORM**: Prisma
- **Authentication**: JWT with Passport
- **API**: RESTful endpoints

### Frontend (Next.js)
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database (or Neon Serverless)
- npm or yarn

## 🚀 Quick Start

**⚠️ Getting "Failed to fetch" error?**  
👉 See [START_HERE.md](./START_HERE.md) for immediate fix!

## 🚀 Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Database Setup

1. Create a PostgreSQL database
2. Copy `backend/.env.example` to `backend/.env`
3. Update `DATABASE_URL` in `backend/.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/maalmo_news?schema=public"
```

4. Generate Prisma client and run migrations:

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed  # Optional: seed initial data
```

### 3. Backend Configuration

1. Copy `backend/.env.example` to `backend/.env`
2. Set `JWT_SECRET` to a strong random string:

```env
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
```

### 4. Frontend Configuration

1. Copy `frontend/.env.example` to `frontend/.env.local`
2. Update API URL if needed:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

- Backend API: http://localhost:3001
- Frontend: http://localhost:3000
- CMS Dashboard: http://localhost:3000/cms
- Login: http://localhost:3000/login

## 👥 User Roles & Permissions

### Journalist
- Create article drafts
- Submit articles for review
- Cannot publish

### Editor
- Review articles
- Approve articles
- Send articles back to draft
- Cannot publish

### Editor-in-Chief
- All Editor permissions
- **ONLY role that can publish articles
- Final publishing authority

### Admin (TECH_ADMIN)
- System management only
- No publishing rights
- User management

## 📝 Editorial Workflow

Articles must move through these states:

1. **IDEA** - Initial concept
2. **DRAFT** - Article being written
3. **IN_REVIEW** - Submitted for editorial review
4. **APPROVED** - Ready for publication
5. **PUBLISHED** - Live on the website
6. **CORRECTED** - Published with corrections
7. **ARCHIVED** - Moved to archive

**State transitions are enforced at the API level with role checks.**

## 🔒 Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Input validation
- Content versioning
- Complete audit logging
- Secure environment variables
- No hardcoded secrets

## 📁 Project Structure

```
maalmo/
├── backend/
│   ├── src/
│   │   ├── auth/          # Authentication & authorization
│   │   ├── articles/      # Article management
│   │   ├── categories/    # Category management
│   │   ├── workflow/      # Editorial workflow & audit
│   │   └── prisma/        # Database service
│   └── prisma/
│       └── schema.prisma  # Database schema
│
└── frontend/
    ├── src/
    │   ├── app/           # Next.js pages
    │   │   ├── cms/       # CMS dashboard
    │   │   ├── admin/     # Admin routes
    │   │   └── ...        # Public pages
    │   ├── components/    # React components
    │   └── context/       # React contexts (Auth, Language)
    └── public/            # Static assets
```

## 🌐 Public Pages

- `/` - Homepage with editorial layout
- `/article/[slug]` - Article pages
- `/category/[slug]` - Category pages
- `/about` - About Maalmo News
- `/editorial-policy` - Editorial policy
- `/corrections` - Corrections policy
- `/contact` - Contact page

## 🔐 CMS Dashboard

Access the CMS at `/cms` (requires authentication):

- **Dashboard** - Editorial overview**
- **Articles** - Manage all articles
- **Drafts** - View draft articles
- **In Review** - Articles awaiting review
- **Approved** - Articles ready to publish
- **Audit Logs** - Complete audit trail

## 📊 Database Schema

Key models:
- `User` - Users with roles
- `Article` - Articles with workflow states
- `Category` - Content categories
- `AuditLog` - Complete audit trail
- `ArticleRevision` - Content versioning

## 🧪 Development

### Backend Commands
```bash
npm run start:dev    # Development server
npm run build        # Build for production
npm run start:prod   # Production server
npm run test         # Run tests
```

### Frontend Commands
```bash
npm run dev          # Development server
npm run build        # Build for production
npm run start        # Production server
```

## 🚢 Deployment

### Backend
1. Set production environment variables
2. Run database migrations: `npx prisma migrate deploy`
3. Build: `npm run build`
4. Start: `npm run start:prod`

### Frontend
1. Set production environment variables
2. Build: `npm run build`
3. Start: `npm run start`

### Database
- Compatible with Neon Serverless PostgreSQL
- Ensure connection pooling for serverless environments

## 📚 API Documentation

### Authentication
- `POST /auth/login` - Login and get JWT token

### Articles
- `GET /articles` - List articles (with filters)
- `GET /articles/:id` - Get article by ID or slug
- `POST /articles` - Create article (authenticated)
- `PATCH /articles/:id` - Update article (authenticated)
- `PATCH /articles/:id/status` - Change article status (role-based)
- `POST /articles/:id/publish` - Publish article (Editor-in-Chief only)
- `GET /articles/:id/audit` - Get audit logs for article

## 🎨 Design Principles

- **Editorial Discipline**: Strict workflow enforcement
- **Accountability**: Complete audit trails
- **Transparency**: Clear separation of news, analysis, and opinion
- **Performance**: Optimized for high traffic
- **Maintainability**: Clean, modular codebase

## 📄 License

Private - Maalmo News Platform

## 🤝 Contributing

This is a production newsroom system. All changes must maintain:
- Editorial workflow integrity
- Security standards
- Audit trail completeness
- Role-based access control

---

**Built for real journalists. Built for trust.**

