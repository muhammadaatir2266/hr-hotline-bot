# Deployment Guide - HR Hotline Bot Frontend

## 🚀 Quick Start

### Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

## 📦 Production Deployment Options

### Option 1: Vercel (Recommended for Next.js)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel deploy --prod
```

3. **Environment Variables**
Set in Vercel dashboard:
- `NEXT_PUBLIC_API_URL` - Backend API URL

### Option 2: Docker

1. **Build Image**
```bash
docker build -t hr-hotline-bot:latest .
```

2. **Run Container**
```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://api.example.com/api/v1 \
  hr-hotline-bot:latest
```

### Option 3: Docker Compose (with Backend)

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://api:8000/api/v1
    depends_on:
      - api

  api:
    image: hr-hotline-api:latest
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/hrbot
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=hrbot
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

Run:
```bash
docker-compose up -d
```

### Option 4: AWS (EC2 + Docker)

1. **Launch EC2 Instance** (t3.small or larger)
2. **Install Docker**
```bash
sudo yum update -y
sudo yum install docker -y
sudo service docker start
```

3. **Deploy**
```bash
docker pull your-registry/hr-hotline-bot:latest
docker run -d -p 80:3000 \
  -e NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1 \
  --restart unless-stopped \
  your-registry/hr-hotline-bot:latest
```

### Option 5: Render

1. Create new Web Service
2. Connect GitHub repository
3. Set build command: `npm run build`
4. Set start command: `npm start`
5. Add environment variables

## 🔧 Environment Variables

### Required for Phase 2

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1
```

### Optional

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SENTRY_DSN=https://xxx@sentry.io/xxx
```

## 🌐 Domain & SSL

### Vercel
- Automatic SSL
- Custom domain in dashboard

### Docker/EC2
Use Nginx reverse proxy with Let's Encrypt:

```nginx
server {
    listen 80;
    server_name hrbot.yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📊 Monitoring

### Health Check Endpoint
The app runs on port 3000. Health check: `GET /`

### Logs
```bash
# Docker
docker logs -f <container-id>

# PM2 (if using)
pm2 logs hr-hotline-bot
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        run: vercel deploy --prod --token=${{ secrets.VERCEL_TOKEN }}
```

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Port Already in Use
```bash
# Find process
lsof -i :3000
# Kill process
kill -9 <PID>
```

### Environment Variables Not Loading
- Ensure `.env.local` exists (local dev)
- Verify environment variables in hosting platform
- Restart the application after changes

## 📈 Performance Optimization

### Enable Compression
Already enabled in Next.js by default

### CDN for Static Assets
- Vercel: Automatic
- AWS: Use CloudFront
- Other: Configure CDN to cache `/_next/static/*`

### Caching Headers
Next.js automatically sets optimal cache headers for static assets.

## 🔐 Security Checklist

- [ ] Set `NEXT_PUBLIC_API_URL` to HTTPS endpoint
- [ ] Enable CORS on backend for frontend domain
- [ ] Use environment variables for sensitive data
- [ ] Enable rate limiting on API
- [ ] Set up CSP headers
- [ ] Regular dependency updates (`npm audit`)

## 📞 Support

For deployment issues, contact the development team or refer to:
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Docs](https://vercel.com/docs)
- [Docker Docs](https://docs.docker.com/)


