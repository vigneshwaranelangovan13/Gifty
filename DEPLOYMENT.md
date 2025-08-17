# Deployment Guide

This guide covers deploying the Wedding Gift Registry application to various platforms.

## Quick Deploy Options

### Option 1: Replit (Recommended for Demo)

1. Fork this repository to your GitHub account
2. Import the repository to Replit
3. Set up environment variables in Replit Secrets:
   ```
   DATABASE_URL=your_postgresql_url
   ```
4. Run `npm install` and `npm run db:push`
5. Click "Run" to start the application

### Option 2: Vercel + Railway

**Frontend (Vercel):**
1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy

**Backend (Railway):**
1. Create a new Railway project
2. Connect your GitHub repository
3. Add PostgreSQL service
4. Set environment variables:
   ```
   DATABASE_URL=your_railway_postgres_url
   NODE_ENV=production
   ```
5. Deploy

### Option 3: Docker

1. Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 5000
CMD ["npm", "start"]
```

2. Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=postgresql://user:password@db:5432/wedding_registry
    depends_on:
      - db
  
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: wedding_registry
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

3. Run: `docker-compose up -d`

## Environment Variables

### Required
- `DATABASE_URL`: PostgreSQL connection string

### Optional
- `NODE_ENV`: Set to "production" for production deployments
- `PORT`: Server port (default: 5000)

## Database Setup

### Using Neon (Recommended)
1. Sign up at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Run `npm run db:push` to create tables

### Using Supabase
1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > Database
3. Copy the connection string
4. Run `npm run db:push`

### Using Railway PostgreSQL
1. Add PostgreSQL service to your Railway project
2. Copy the connection string from the service
3. Set as `DATABASE_URL` environment variable

## Production Optimizations

### Build Optimization
```json
{
  "scripts": {
    "build": "vite build",
    "start": "NODE_ENV=production tsx server/index.ts"
  }
}
```

### Server Configuration
For production, consider:
- Setting up a reverse proxy (nginx)
- Enabling HTTPS
- Adding rate limiting
- Setting up monitoring
- Configuring caching headers

### Example nginx configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Monitoring

### Health Check Endpoint
Add to `server/routes.ts`:
```typescript
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
```

### Logging
Consider adding structured logging:
```bash
npm install winston
```

## Scaling Considerations

1. **Database Connection Pooling**: Use connection pooling for high traffic
2. **CDN**: Serve static assets via CDN
3. **Load Balancing**: Multiple server instances behind a load balancer
4. **Caching**: Redis for session storage and caching
5. **File Storage**: S3 or similar for QR code storage if needed

## Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Database credentials rotated
- [ ] CORS configured properly
- [ ] Rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] Error messages don't leak sensitive info

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check DATABASE_URL format
   - Verify network connectivity
   - Ensure database exists

2. **Build Failures**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify all environment variables

3. **QR Code Generation Issues**
   - Ensure canvas support in deployment environment
   - Check qrcode library compatibility

### Debug Mode
Set `NODE_ENV=development` and add console logging to troubleshoot issues.

## Backup Strategy

1. **Database Backups**: Schedule regular PostgreSQL backups
2. **Code Backups**: Git repository with multiple remotes
3. **Environment Variables**: Secure storage of all configuration

## Support

For deployment issues:
1. Check the GitHub Issues page
2. Review deployment logs
3. Verify all environment variables are set correctly
4. Test database connectivity independently