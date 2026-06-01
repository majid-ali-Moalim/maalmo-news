# 🚀 START HERE - Maalmo News Setup

## The Error You're Seeing

**"Failed to fetch"** means the frontend cannot connect to the backend API.

**Root Cause:** The backend server is not running on port 3001.

## Quick Fix (3 Steps)

### Step 1: Start the Backend

**Open a terminal and run:**

```bash
cd backend
npm run start:dev
```

**OR on Windows, double-click:**
```
backend/start.bat
```

**You should see:**
```
🚀 Maalmo News API is running on: http://localhost:3001
```

### Step 2: Verify Backend is Running

**Open in browser:**
http://localhost:3001/health

**Should show:**
```json
{"status":"ok","service":"Maalmo News API",...}
```

### Step 3: Refresh Frontend

**Go back to:**
http://localhost:3000

The error should be gone!

---

## If Backend Won't Start

### Check 1: Database Connection

**Backend needs a database!**

1. Create `backend/.env` file:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/maalmo_news?schema=public"
JWT_SECRET="your-secret-key-here"
PORT=3001
```

2. Run migrations:
```bash
cd backend
npx prisma generate
npx prisma migrate dev
```

### Check 2: Dependencies Installed?

```bash
cd backend
npm install
```

### Check 3: Port 3001 Already in Use?

**Windows:**
```powershell
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:3001 | xargs kill
```

---

## Complete Setup (First Time)

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (new terminal)
cd frontend
npm install
```

### 2. Setup Database

1. Create PostgreSQL database
2. Create `backend/.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/maalmo_news?schema=public"
JWT_SECRET="change-this-to-random-string"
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

**Wait for:** `🚀 Maalmo News API is running on: http://localhost:3001`

### 4. Start Frontend (New Terminal)

```bash
cd frontend
npm run dev
```

### 5. Open Browser

- Frontend: http://localhost:3000
- Backend Health: http://localhost:3001/health

---

## Troubleshooting

### "Failed to fetch" Error

✅ **Backend not running** → Start it with `npm run start:dev`  
✅ **Wrong port** → Check backend is on 3001  
✅ **CORS error** → Should be fixed, but check browser console  
✅ **Database error** → Check DATABASE_URL in .env  

### Backend Won't Start

✅ **Missing .env** → Create it with DATABASE_URL  
✅ **Database not running** → Start PostgreSQL  
✅ **Port in use** → Kill process on port 3001  
✅ **Module errors** → Run `npm install` again  

### Still Having Issues?

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for detailed solutions.

---

## What's Running Where?

- **Frontend:** http://localhost:3000 (Next.js)
- **Backend API:** http://localhost:3001 (NestJS)
- **Database:** PostgreSQL (your connection string)

All three must be running for the app to work!

