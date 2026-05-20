# FinBot — GitHub + Vercel Deployment Guide

## STEP 1: Prepare the project

Run these commands in your project root folder:

```bash
# Make sure .env.local is gitignored (never commit real keys)
echo ".env.local" >> .gitignore
echo ".env" >> .gitignore

# Install all dependencies
npm install

# Test local build works before deploying
npm run build
```

## STEP 2: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# First commit
git commit -m "feat: initial FinBot app — Next.js + Firebase + OpenAI"

# Connect and push to your repository
git remote add origin https://github.com/AADI77GIT/AI-FINANCE-ADVISOR.git
git branch -M main
git push -u origin main
```

If the remote already exists, use:

```bash
git remote set-url origin https://github.com/AADI77GIT/AI-FINANCE-ADVISOR.git
git push -u origin main
```

## STEP 3: Deploy to Vercel

Option A — Via Vercel CLI (Recommended):

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (run from project root)
vercel
```

Follow the prompts:

- Set up and deploy? Y
- Which scope? Select your account
- Link to existing project? N
- Project name: `finbot-ai-advisor`
- Directory: `./`
- Override settings? N

For production deployment:

```bash
vercel --prod
```

Option B — Via Vercel Dashboard:

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your `AI-FINANCE-ADVISOR` GitHub repo
4. Framework: Next.js (auto-detected)
5. Click "Environment Variables" and add ALL variables from `.env.local`:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL = gpt-4o`
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_APP_URL = https://your-app.vercel.app`
6. Click Deploy!

## STEP 4: Update environment after deploy

After Vercel gives you a URL, for example `https://finbot-ai-advisor.vercel.app`:

1. Update `NEXT_PUBLIC_APP_URL` in Vercel dashboard to your real URL
2. In Firebase Console -> Authentication -> Authorized domains -> Add your `.vercel.app` domain
3. Redeploy:

```bash
vercel --prod
```

## STEP 5: Future updates

```bash
# After any code change:
git add .
git commit -m "your change description"
git push origin main
```

Vercel auto-deploys on every push to `main`.
