# Troubleshooting Guide

## "Failed to fetch" Error

This error typically occurs when the frontend cannot connect to the backend API. Here's how to fix it:

### 1. Check if Backend is Running

**Backend should be running on port 3001**

```bash
cd backend
npm run start:dev
```

You should see:
```
🚀 Maalmo News API is running on: http://localhost:3001
```

### 2. Check if Frontend is Running

**Frontend should be running on port 3000**

```bash
cd frontend
npm run dev
```

### 3. Verify Environment Variables

**Backend** (`backend/.env`):
```env
DATABASE_URL="postgresql://user:password@localhost:5432/maalmo_news?schema=public"
JWT_SECRET="your-secret-key"
PORT=3001
```

**Frontend** (`frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 4. Check CORS Configuration

The backend CORS is configured to allow:
- `http://localhost:3000`
- `http://localhost:3001`
- `http://127.0.0.1:3000`
- `http://127.0.0.1:3001`

If you're using a different port, update `backend/src/main.ts`.

### 5. Database Connection Issues

If you see database errors:

```bash
cd backend
npx prisma generate
npx prisma migrate dev
```

### 6. Port Already in Use

If port 3001 is already in use:

**Option 1: Change backend port**
```env
# backend/.env
PORT=3002
```

**Option 2: Kill the process using port 3001**
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3001 | xargs kill
```

### 7. Network/Firewall Issues

- Disable VPN if active
- Check Windows Firewall settings
- Ensure no proxy is blocking localhost

### 8. Browser Console Errors

Open browser DevTools (F12) and check:
- **Console tab**: Look for specific error messages
- **Network tab**: Check if requests are being made and what status codes they return

### 9. Common Error Messages

**"Unable to connect to the server"**
- Backend is not running
- Wrong API URL in frontend
- Port mismatch

**"401 Unauthorized"**
- Invalid or expired JWT token
- User not logged in
- Token not included in request headers

**"403 Forbidden"**
- User doesn't have required role
- Workflow transition not allowed

**"404 Not Found"**
- API endpoint doesn't exist
- Wrong URL path
- Article/resource not found

### 10. Quick Health Check

Test if backend is accessible:

```bash
# In browser or using curl
curl http://localhost:3001/articles/highlights
```

Should return JSON data or an empty array.

### 11. Reset Everything

If nothing works:

```bash
# Stop all processes
# Kill backend and frontend

# Backend
cd backend
rm -rf node_modules dist
npm install
npx prisma generate
npm run start:dev

# Frontend (new terminal)
cd frontend
rm -rf node_modules .next
npm install
npm run dev
```

### 12. Check Logs

**Backend logs** will show:
- Server startup
- API requests
- Database queries
- Errors

**Frontend logs** (browser console):
- Network errors
- React errors
- API response errors

---

## Still Having Issues?

1. Check that both servers are running
2. Verify ports match in environment variables
3. Check browser console for specific errors
4. Verify database is running and accessible
5. Ensure all dependencies are installed

