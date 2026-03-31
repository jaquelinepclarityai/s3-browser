# S3 Browser — Netlify Edition

Browse and download files from any AWS S3 bucket via a clean web UI.
Users provide their own credentials — nothing is ever stored.

## Deploy to Netlify (Free — 3 steps)

### Step 1 — Push to GitHub
```bash
# Create a new repo on github.com, then:
git init
git add .
git commit -m "S3 Browser"
git remote add origin https://github.com/YOUR_USERNAME/s3-browser.git
git push -u origin main
```

### Step 2 — Connect to Netlify
1. Go to https://app.netlify.com
2. Click **"Add new site" → "Import an existing project"**
3. Choose **GitHub** and select your repo
4. Build settings are auto-detected from `netlify.toml`
5. Click **"Deploy site"**

### Step 3 — Done! 🎉
Netlify gives you a free URL like `https://your-site-name.netlify.app`

---

## Local Development
```bash
npm install -g netlify-cli
npm install
netlify dev
# Open http://localhost:8888
```

---

## Project Structure
```
s3-browser-netlify/
├── public/
│   └── index.html          # Frontend UI (no build step needed)
├── netlify/
│   └── functions/
│       ├── list.mjs         # Lists S3 folders & files
│       └── download.mjs     # Generates presigned download URLs
├── netlify.toml             # Netlify config
└── package.json
```

---

## Required AWS IAM Permissions
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:ListBucket", "s3:GetObject"],
    "Resource": [
      "arn:aws:s3:::YOUR-BUCKET",
      "arn:aws:s3:::YOUR-BUCKET/*"
    ]
  }]
}
```

## Security
- Credentials only used server-side in Netlify Functions
- Never logged, stored, or cached
- Download links expire in 15 minutes
