# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Add Icons (2 minutes)

The extension needs 3 icon files. Choose the easiest option:

**Option A: Use any existing images (fastest)**
```bash
# Just copy any 3 PNG files and rename them:
cp ~/Pictures/any-image.png icons/icon16.png
cp ~/Pictures/any-image.png icons/icon48.png
cp ~/Pictures/any-image.png icons/icon128.png
```

**Option B: Download from the internet**
- Go to https://www.flaticon.com
- Search for "briefcase" and download a PNG
- Rename it 3 times: icon16.png, icon48.png, icon128.png
- Put all 3 in the `icons` folder

### Step 2: Load Extension in Chrome (1 minute)

1. Open Chrome
2. Go to `chrome://extensions/`
3. Toggle **Developer mode** ON (top right)
4. Click **Load unpacked**
5. Select the `JobApplyAssistant` folder
6. Done! ✅

### Step 3: Set Up Your Profile (2 minutes)

1. Click the extension icon in Chrome toolbar
2. Click **"Edit Profile Info"**
3. Fill in your details:
   - Name, Email, Phone
   - Years of experience
   - Skills
   - Location
4. Click **Save Profile**

### Step 4: Start Using! (Now!)

**Try it on LinkedIn:**
1. Go to https://www.linkedin.com/jobs/
2. Click on any "Easy Apply" job
3. Click the extension icon
4. Click **"Auto-Fill Current Page"**
5. Watch the magic! ✨

**Try it on Naukri:**
1. Go to https://www.naukri.com
2. Search for jobs
3. Click "Apply" on any job
4. The extension will auto-fill the form

## 🎯 Tips

- **Enable "Auto-fill on page load"** for hands-free automation
- **Track your applications** by clicking "View Applications"
- **Export to CSV** to keep a backup of all your applications
- **Customize the code** - it's open source!

## ⚡ Advanced: AI Cover Letters

Want AI-generated cover letters? Now integrated with Claude API!

1. **Get your Claude API key** (free $5 credits):
   - Go to https://console.anthropic.com/
   - Sign up and create an API key
   - You'll get ~150-500 free AI cover letters!

2. **Configure the extension**:
   - Click extension icon → "Configure AI & Settings"
   - Paste your API key
   - Toggle "Enable AI Cover Letters" ON
   - Done! 🎉

📖 **Full setup guide**: See [AI_COVER_LETTER_SETUP.md](AI_COVER_LETTER_SETUP.md) for detailed instructions

## 🆘 Troubleshooting

**Extension won't load?**
- Make sure you added the 3 icon files
- Check that all files are in the correct folders
- Reload the extension on chrome://extensions

**Auto-fill not working?**
- Make sure you filled out your profile
- Try clicking "Auto-Fill Current Page" manually
- Some fields may need manual review

**Still stuck?**
- Check the Chrome console (F12) for error messages
- Make sure you're on a supported site (LinkedIn or Naukri)

## 🎨 Customize It

Feel free to modify:
- `ui/popup.css` - Change colors and styling
- `src/*-autofill.js` - Adjust auto-fill logic
- `manifest.json` - Add more job sites

## 📱 Support

Built by developers, for job seekers. If you need help, check the README.md or modify the code yourself!

---

**You're all set! Happy job hunting! 🎯**
