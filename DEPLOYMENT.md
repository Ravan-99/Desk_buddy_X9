# Deploying to Netlify

This guide covers deploying your Next.js robotics website to Netlify.

## Prerequisites

- GitHub account
- Netlify account (free tier available)
- Your project pushed to GitHub

## Deployment Steps

### Method 1: Manual Deployment (No GitHub Required)

Use the Netlify CLI to deploy directly from your computer.

1.  **Install Netlify CLI**
    ```bash
    npm install -g netlify-cli
    ```

2.  **Build Your Project**
    ```bash
    npm run build
    ```

3.  **Login to Netlify**
    ```bash
    netlify login
    ```
    This will open your browser to authenticate.

4.  **Deploy**
    ```bash
    netlify deploy --prod
    ```
    - Select: **Create & configure a new site**
    - Team: Your team
    - Site name: (Leave blank for random, or type a name)
    - **Publish directory**: Type `.next` (Important!)

### Method 2: GitHub (Optional)

1. Go to [https://netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose "Deploy with GitHub"
4. Authorize Netlify to access your GitHub account
5. Select your repository (`robox`)

### 3. Configure Build Settings

Netlify should auto-detect Next.js. Verify these settings:

- **Branch to deploy**: `main` (or your default branch)
- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Functions directory**: (leave empty)

These settings are already configured in `netlify.toml`.

### 4. Install Netlify Next.js Plugin

The `netlify.toml` file includes the Next.js plugin configuration:

```toml
[[plugins]]
  package = "@netlify/plugin-nextjs"
```

This will be automatically installed during deployment.

### 5. Deploy

1. Click "Deploy site"
2. Wait for the build to complete (2-5 minutes)
3. Your site will be live at a Netlify URL: `https://random-name.netlify.app`

## Custom Domain (Optional)

### Add Custom Domain

1. Go to "Site settings" → "Domain management"
2. Click "Add custom domain"
3. Enter your domain name
4. Follow Netlify's DNS configuration instructions

### Configure DNS

Add these DNS records at your domain provider:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: your-site.netlify.app
```

## Environment Variables

If you need environment variables:

1. Go to "Site settings" → "Build & deploy" → "Environment"
2. Click "Edit variables"
3. Add your variables (e.g., API keys)

## Continuous Deployment

Netlify automatically rebuilds your site when you push to GitHub:

1. Make changes locally
2. Commit and push to GitHub
3. Netlify automatically detects changes and rebuilds

## Build Optimization

### Enable Build Plugins

Already configured in `netlify.toml`:

- Next.js plugin for optimized deployment
- Automatic image optimization
- Edge functions support

### Speed Up Builds

Add to `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"
  NPM_FLAGS = "--legacy-peer-deps"
```

## Troubleshooting

### Build Fails

**Error**: "Module not found"

```bash
# Ensure all dependencies are in package.json
npm install
git add package.json package-lock.json
git push
```

**Error**: "Out of memory"

Add to `netlify.toml`:

```toml
[build.environment]
  NODE_OPTIONS = "--max_old_space_size=4096"
```

### 3D Scene Not Working

Ensure client-side rendering:

- Check `SceneWrapper.tsx` uses `dynamic` import with `ssr: false`
- Verify WebGL is supported in deployment environment

### Images Not Loading

- Use absolute paths: `/images/filename.jpg`
- Ensure images are in `public/` directory
- Check file extensions match

## Deploy Previews

Netlify creates preview deployments for pull requests:

1. Create a new branch
2. Push changes
3. Create PR on GitHub
4. Netlify creates preview URL
5. Test before merging

## Performance

### Check Build Time

View in Netlify dashboard → "Deploys" → Select deployment

Typical build time: 3-5 minutes

### Check Site Speed

Use Netlify Analytics or external tools:

- Google PageSpeed Insights
- GTmetrix
- WebPageTest

## Monitoring

### Deploy Notifications

Set up notifications in Netlify:

1. "Site settings" → "Build & deploy" → "Deploy notifications"
2. Add email or Slack notifications
3. Get notified on successful/failed builds

### Analytics

Enable Netlify Analytics:

1. "Site settings" → "Analytics"
2. Enable analytics (paid feature)
3. View traffic and performance data

## Rollback

To rollback to a previous version:

1. Go to "Deploys"
2. Find the working version
3. Click "Publish deploy"

## Support

For deployment issues:

- Check [Netlify Docs](https://docs.netlify.com)
- Visit [Netlify Community](https://answers.netlify.com)
- Contact Netlify support

---

**Your site should now be live! Share the URL with your supervisor and team.**
