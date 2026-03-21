---
description: How to deploy the Holiday House app to lbcheung.com
---

# Guide: Deploying to lbcheung.com

This workflow covers deploying the Holiday House application to your custom domain using Render.

## Prerequisites
- GitHub repository: `https://github.com/lbcheung/holiday-house-updated.git`
- Render account connected to GitHub
- Access to domain registrar for lbcheung.com

---

## Step 1: Deploy to Render

### 1.1 Create New Service from Blueprint

1. Go to [dashboard.render.com](https://dashboard.render.com)
2. Click **New +** → **Blueprint**
3. Connect your GitHub account (if not already connected)
4. Select the repository: `lbcheung/holiday-house-updated`
5. Render will detect the `render.yaml` file
6. Click **Apply** to create the service

### 1.2 Monitor Deployment

- Watch the build logs in the Render dashboard
- Wait for the deployment to complete (usually 2-5 minutes)
- Note the default URL (e.g., `holiday-house.onrender.com`)

### 1.3 Test Default Deployment

Visit the Render URL and verify:
- Homepage loads correctly
- Images display properly
- Form submission works
- Admin panel is accessible at `/admin`

---

## Step 2: Configure Custom Domain

### 2.1 Add Domain in Render

1. In your Render service dashboard, go to **Settings**
2. Scroll to **Custom Domain** section
3. Click **Add Custom Domain**
4. Enter: `lbcheung.com`
5. Optionally add: `www.lbcheung.com`
6. Render will provide DNS instructions

### 2.2 Update DNS Settings

Log into your domain registrar and add these DNS records:

**For root domain (lbcheung.com):**
- Type: `A` or `ALIAS` (depends on registrar)
- Name: `@` or leave blank
- Value: (IP address or target provided by Render)
- TTL: `3600` (or default)

**For www subdomain (optional):**
- Type: `CNAME`
- Name: `www`
- Value: (CNAME target provided by Render)
- TTL: `3600` (or default)

### 2.3 Wait for DNS Propagation

- DNS changes can take 5 minutes to 48 hours
- Usually completes within 1 hour
- Check status in Render dashboard

### 2.4 SSL Certificate

- Render automatically provisions SSL via Let's Encrypt
- This happens once DNS is configured
- Certificate auto-renews

---

## Step 3: Verify Deployment

### 3.1 Basic Tests

Visit `https://lbcheung.com` and verify:
- [ ] Homepage loads with HTTPS
- [ ] All images display (Bungalow, Macau, Villa)
- [ ] Location descriptions expand/collapse
- [ ] Mobile responsive design works

### 3.2 Functionality Tests

- [ ] Submit a preference form
- [ ] Edit an existing submission
- [ ] View admin panel at `/admin`
- [ ] Check "Top 10 Combinations" display
- [ ] Test "Reveal Choices" button

### 3.3 Security Tests

- [ ] HTTPS works (no browser warnings)
- [ ] HTTP redirects to HTTPS
- [ ] SSL certificate is valid

---

## Step 4: Future Updates

When you make code changes:

// turbo-all
1. Commit changes locally:
```powershell
git add .
git commit -m "Description of changes"
```

2. Push to GitHub:
```powershell
git push origin main
```

3. Render will automatically detect the push and redeploy

---

## Troubleshooting

### Build Fails
- Check Render build logs for errors
- Verify `requirements.txt` has all dependencies
- Ensure `render.yaml` is correct

### Domain Not Working
- Verify DNS records are correct
- Check DNS propagation: `nslookup lbcheung.com`
- Wait longer (DNS can take up to 48 hours)

### App Crashes
- Check Render logs in dashboard
- Verify environment variables are set
- Ensure `SECRET_KEY` is configured

### Data Loss
- Current setup uses filesystem storage
- Data resets on each deployment
- Consider migrating to PostgreSQL for persistence
