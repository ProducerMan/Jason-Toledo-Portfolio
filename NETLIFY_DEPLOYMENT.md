# Netlify Deployment Guide

## Quick Start

1. **Create a Netlify Account**
   - Go to https://netlify.com
   - Sign up with GitHub, GitLab, or email

2. **Connect Your Repository**
   - Click "New site from Git"
   - Connect your Git provider (GitHub, GitLab, Bitbucket)
   - Select this repository

3. **Configure Build Settings**
   - Build command: `pnpm build`
   - Publish directory: `dist/public`
   - These are already configured in `netlify.toml`

4. **Deploy**
   - Netlify will automatically build and deploy your site
   - You'll get a free .netlify.app domain

5. **Connect Your Custom Domain (jasontoledo.net)**
   - In Netlify Dashboard, go to Site Settings → Domain Management
   - Click "Add custom domain"
   - Enter `jasontoledo.net`
   - Follow the DNS configuration instructions
   - Update your GoDaddy DNS records to point to Netlify's nameservers

## Alternative: Manual Upload

If you don't want to use Git:
1. Build locally: `pnpm build`
2. Drag and drop the `dist/public` folder to Netlify's deploy area
3. Your site will be live immediately

## Environment Variables

If you add any API keys or secrets later:
1. Go to Site Settings → Build & Deploy → Environment
2. Add your variables there
3. Netlify will inject them during builds

## Support

For more help: https://docs.netlify.com/
