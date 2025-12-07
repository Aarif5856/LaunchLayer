# Deployment Guide

This template is ready to deploy on various platforms. Here are deployment instructions for the most popular platforms.

## 🚀 Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Import your repository**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository

3. **Configure project**
   - Framework Preset: Next.js (auto-detected)
   - Build Command: `pnpm build` (or `npm run build`)
   - Output Directory: `.next`
   - Install Command: `pnpm install` (or `npm install`)

4. **Deploy**
   - Click "Deploy"
   - Your site will be live in ~2 minutes!

**Environment Variables (Optional)**
- `NEXT_PUBLIC_SITE_NAME` - Your site name
- `NEXT_PUBLIC_SITE_URL` - Your production URL

## 🌐 Netlify

1. **Build Settings**
   - Build command: `pnpm build`
   - Publish directory: `.next`

2. **Deploy**
   - Connect your Git repository
   - Netlify will auto-detect Next.js settings

## ☁️ AWS Amplify

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Connect your Git repository

2. **Build Settings**
   - Build command: `pnpm build && pnpm export`
   - Output directory: `out`

## 🐳 Docker Deployment

Create a `Dockerfile` in the root:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json pnpm-lock.yaml* ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm install -g pnpm && pnpm build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

## 📦 Static Export (Optional)

To export as static HTML:

1. Update `next.config.mjs`:
```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```

2. Build:
```bash
pnpm build
```

3. Deploy the `out` folder to any static hosting.

## ⚙️ Build Configuration

### Production Build

```bash
pnpm build
pnpm start
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

## 🔍 Pre-Deployment Checklist

- [ ] Update `config/site.ts` with your content
- [ ] Update `package.json` name and version
- [ ] Set environment variables
- [ ] Test build locally: `pnpm build`
- [ ] Fix any TypeScript errors
- [ ] Update README with your information
- [ ] Test all pages and routes
- [ ] Verify responsive design on mobile/tablet
- [ ] Check dark/light mode switching
- [ ] Test form submissions (if applicable)

## 📊 Performance Optimization

- Images are optimized automatically (if `unoptimized: false`)
- CSS is automatically minified
- JavaScript is code-split automatically
- Static assets are cached

## 🛡️ Security

- Keep dependencies updated: `pnpm update`
- Use environment variables for sensitive data
- Enable HTTPS in production
- Review and update security headers if needed

---

Need help? Open an issue on GitHub or check Next.js deployment docs.

