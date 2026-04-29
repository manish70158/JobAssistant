# JobApply Assistant - Project Overview

## 📁 Project Structure

```
JobApplyAssistant/
├── manifest.json              # Extension configuration
├── README.md                  # Full documentation
├── QUICK_START.md            # 5-minute setup guide
├── ICON_INSTRUCTIONS.md      # How to add icons
├── PROJECT_OVERVIEW.md       # This file
│
├── icons/                    # Extension icons
│   ├── icon16.png           # (needs to be added)
│   ├── icon48.png           # (needs to be added)
│   ├── icon128.png          # (needs to be added)
│   ├── icon-template.svg    # Template for creating icons
│   └── PLACEHOLDER.txt      # Instructions
│
├── ui/                       # User interface files
│   ├── popup.html           # Main popup interface
│   ├── popup.css            # Popup styling
│   ├── popup.js             # Popup functionality
│   ├── profile.html         # User profile editor
│   ├── profile.js           # Profile save/load logic
│   ├── applications.html    # Application tracker
│   └── applications.js      # Tracker functionality
│
└── src/                      # Core extension logic
    ├── background.js         # Service worker (background tasks)
    ├── linkedin-autofill.js  # LinkedIn automation
    └── naukri-autofill.js    # Naukri automation
```

## 🔧 How It Works

### 1. Extension Architecture

```
┌─────────────────┐
│  Browser Icon   │ ← User clicks
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Popup UI      │ ← Shows stats, settings, actions
│  (popup.html)   │
└────────┬────────┘
         │
         ├──────────────────┐
         │                  │
         ▼                  ▼
┌─────────────────┐  ┌──────────────────┐
│  Background.js  │  │  Content Scripts │
│  (Coordinator)  │  │  (Auto-fillers)  │
└────────┬────────┘  └────────┬─────────┘
         │                    │
         ▼                    ▼
┌─────────────────┐  ┌──────────────────┐
│ Chrome Storage  │  │    Web Pages     │
│ (User profile   │  │  (LinkedIn/      │
│  + app history) │  │   Naukri forms)  │
└─────────────────┘  └──────────────────┘
```

### 2. Data Flow

1. **User sets up profile** → Saved to Chrome local storage
2. **User visits job site** → Content script detects job application page
3. **Auto-fill triggered** → Content script requests profile data
4. **Form filled** → User reviews and submits
5. **Application tracked** → Saved to local storage
6. **View stats** → Displayed in popup and applications page

### 3. Key Components

#### Manifest.json
- Defines extension metadata
- Sets permissions (storage, tabs)
- Configures content scripts for LinkedIn and Naukri
- Registers background service worker

#### Background Service Worker
- Manages user profile storage
- Handles application tracking
- Generates AI cover letters (placeholder)
- Coordinates between popup and content scripts

#### Content Scripts
- Inject into LinkedIn and Naukri pages
- Detect job application forms
- Auto-fill form fields
- Extract job information for tracking
- Show in-page notifications

#### Popup UI
- Shows application statistics
- Quick access to profile editor
- Manual auto-fill trigger
- Settings toggles (auto-fill, AI)

## 🎨 Customization Guide

### Adding More Job Sites

1. **Update manifest.json:**
```json
{
  "host_permissions": [
    "*://newjobsite.com/*"
  ],
  "content_scripts": [
    {
      "matches": ["*://newjobsite.com/*"],
      "js": ["src/newjobsite-autofill.js"]
    }
  ]
}
```

2. **Create content script:**
```javascript
// src/newjobsite-autofill.js
// Copy structure from linkedin-autofill.js
// Modify selectors for the new site
```

### Changing Colors

Edit `ui/popup.css`:
```css
/* Find these gradient definitions */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Replace with your colors */
background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
```

### Modifying Auto-fill Logic

Edit field mapping in content scripts:
```javascript
const fieldMap = {
    'name': userProfile.name,
    'custom-field': userProfile.customValue,
    // Add your mappings here
};
```

### Adding AI Integration

Update `src/background.js` → `generateCoverLetter()`:
```javascript
async function generateCoverLetter(data) {
    const response = await fetch('YOUR_API_URL', {
        method: 'POST',
        headers: {
            'Authorization': 'Bearer YOUR_API_KEY',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            prompt: `Generate cover letter for ${data.jobTitle}...`
        })
    });
    
    const result = await response.json();
    return { success: true, coverLetter: result.text };
}
```

## 🔒 Security & Privacy

### Data Storage
- **All data stored locally** using Chrome Storage API
- **No external servers** - data never leaves your device
- **No tracking or analytics**

### Permissions Required
- `storage` - Save profile and applications
- `tabs` - Open profile/tracker pages
- `activeTab` - Auto-fill current page
- `host_permissions` - Access LinkedIn/Naukri

### No Account Required
- No sign-up or login
- No data collection
- No usage tracking

## 🐛 Debugging

### View Logs
1. Open Chrome DevTools (F12)
2. Go to Console tab
3. Look for messages starting with "JobApply Assistant:"

### Test Background Script
1. Go to `chrome://extensions`
2. Click "Service Worker" under your extension
3. See background.js console logs

### Test Content Script
1. Open job site (LinkedIn/Naukri)
2. Press F12 for DevTools
3. Check console for content script messages

### Common Issues

**Extension won't load:**
- Check all files are in correct locations
- Verify manifest.json syntax (use JSON validator)
- Add the required icon files

**Auto-fill not working:**
- Profile must be set up first
- Some sites change their HTML structure
- Update selectors in content scripts if needed

**Data not saving:**
- Check Chrome storage permissions
- Look for errors in background service worker console

## 📊 Metrics

The extension tracks:
- Total applications submitted
- Applications this week
- Applications this month
- Job title, company, location per application
- Application date and URL
- Platform used (LinkedIn/Naukri)

Export options:
- CSV export of all data
- No cloud sync (privacy-focused)

## 🚀 Future Enhancement Ideas

- [ ] Add Indeed.com support
- [ ] Add Monster.com support
- [ ] Implement actual AI API integration
- [ ] Add browser notifications
- [ ] Add application status tracking (applied, interview, rejected, etc.)
- [ ] Add resume/CV upload automation
- [ ] Add keyboard shortcuts
- [ ] Dark mode UI
- [ ] Application reminders
- [ ] Analytics dashboard with charts

## 📝 License

**Completely Free & Open Source**
- Use commercially
- Modify as needed
- Distribute freely
- No attribution required (but appreciated!)

## 🤝 Contributing

Want to improve it?
1. Fork the project
2. Make your changes
3. Test thoroughly
4. Share with the community!

## 💡 Tips for Best Results

1. **Keep profile updated** - More accurate auto-fills
2. **Review before submitting** - Always double-check
3. **Customize for your needs** - Modify the code
4. **Track everything** - Export CSV regularly
5. **Be responsible** - Follow job site terms of service

---

**Built with ❤️ for job seekers**

This is YOUR extension now - modify it, improve it, share it!
