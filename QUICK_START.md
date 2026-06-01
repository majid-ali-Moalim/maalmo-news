# Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js 18+ installed
- ✅ PostgreSQL database running (or Neon Serverless connection string)
- ✅ npm or yarn package manager

## Step-by-Step Setup

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Database Setup

1. Create a PostgreSQL database (or use Neon Serverless)
2. Copy environment file:
   ```bash
   # In backend directory
   # Create .env file with:
   DATABASE_URL="postgresql://user:password@localhost:5432/maalmo_news?schema=public"
   JWT_SECRET="your-super-secret-jwt-key-change-this"
   PORT=3001
   ```

3. Run migrations:
   ```bash
   cd backend
   npx prisma generate
   npx prisma migrate dev --name init
   ```

### 3. Start Backend

```bash
cd backend
npm run start:dev
```

**Expected output:**
```
🚀 Maalmo News API is running on: http://localhost:3001
```

**Test it:**
Open browser: http://localhost:3001/health
Should return: `{"status":"ok","service":"Maalmo News API",...}`

### 4. Start Frontend

**In a new terminal:**
```bash
cd frontend
npm run dev
```

**Expected output:**
```
  ▲ Next.js 16.1.1
  - Local:        http://localhost:3000
```

### 5. Verify Everything Works

1. **Backend Health Check:**
   - Visit: http://localhost:3001/health
   - Should return JSON with status "ok"

2. **Frontend Homepage:**
   - Visit: http://localhost:3000
   - Should load the Maalmo News homepage

3. **CMS Login:**
   - Visit: http://localhost:3000/login
   - Should show login form

## Common First-Time Issues

### "Failed to fetch" Error

**Solution:**
1. Ensure backend is running (check terminal for startup message)
2. Check backend is on port 3001
3. Verify CORS is enabled (should be automatic)
4. Check browser console for specific error

### Database Connection Error

**Solution:**
1. Verify PostgreSQL is running
2. Check DATABASE_URL in backend/.env
3. Test connection: `psql $DATABASE_URL`
4. Run: `npx prisma migrate dev`

### Port Already in Use

**Solution:**
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3001 | xargs kill
```

### Module Not Found

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. **Create a user** (via Prisma seed or manually)
2. **Login** at http://localhost:3000/login
3. **Access CMS** at http://localhost:3000/cms
4. **Create your first article**

## Need Help?

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for detailed solutions.

