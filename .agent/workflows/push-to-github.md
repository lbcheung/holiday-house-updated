---
description: How to push the Holiday House project to GitHub
---

# Guide: Pushing to GitHub

Since your project isn't a git repository yet, follow these steps to get it onto GitHub.

### 1. Initialize Git locally
Open your terminal in the `holiday-house` folder and run:
```powershell
git init
git add .
git commit -m "Initial commit: Holiday House App with Render config"
```

### 2. Create a new repository on GitHub
1. Go to [github.com/new](https://github.com/new).
2. Name it `holiday-house`.
3. Keep it **Public** (or Private if you prefer).
4. **Do NOT** initialize with a README, license, or gitignore (we already have those).
5. Click **Create repository**.

### 3. Link and Push
Copy the "remote add" command from your new GitHub page (it looks like the first line below) and run these:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/holiday-house.git
git branch -M main
git push -u origin main
```

### 4. Deploy to Render
1. Go to [dashboard.render.com](https://dashboard.render.com).
2. Click **New +** -> **Blueprint**.
3. Connect your GitHub account and select the `holiday-house` repository.
4. Render will detect the `render.yaml` file and set up the service automatically!
