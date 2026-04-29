# 🔧 Troubleshooting Guide

## Auto-Fill Not Working

If the "Auto-Fill Current Page" button is not working on LinkedIn or Naukri, follow these steps:

### Step 1: Check Console Logs

1. **Open the job page** (LinkedIn or Naukri)
2. Press **F12** to open Developer Tools
3. Go to the **Console** tab
4. Look for messages like:
   - `JobApply Assistant: LinkedIn script loaded` ✅
   - `JobApply Assistant: Naukri script loaded` ✅

**If you DON'T see these messages:**
- The content script didn't load
- Go to Step 2 (Reload Extension)

### Step 2: Reload the Extension

1. Go to `chrome://extensions/`
2. Find **JobApply Assistant**
3. Click the **Reload** button (🔄 icon)
4. **Refresh the job page** you're on
5. Check console logs again

### Step 3: Verify Permissions

1. Go to `chrome://extensions/`
2. Click **Details** on JobApply Assistant
3. Scroll to **Site access**
4. Make sure it shows:
   - `On linkedin.com` ✅
   - `On www.naukri.com` ✅

**If it says "On click" or "When you click the extension":**
1. Change it to **"On specific sites"**
2. Make sure the sites are listed

### Step 4: Check Your Profile

The extension needs your profile data to auto-fill:

1. Click the extension icon
2. Click **"Edit Profile Info"**
3. Fill in at least:
   - Name ✅
   - Email ✅
   - Phone ✅
   - Skills ✅
   - Years of Experience ✅
4. Click **Save Profile**

### Step 5: Test on the Right Page

**For LinkedIn:**
- Must be on a **job posting page** with URL like:
  - `linkedin.com/jobs/view/...`
  - `linkedin.com/jobs/collections/...`
- Click the **"Easy Apply"** button first
- Then click extension → "Auto-Fill Current Page"

**For Naukri:**
- Must be on a **job application page**
- After clicking "Apply" on a job
- Then click extension → "Auto-Fill Current Page"

### Step 6: Check for Errors

1. Open the job page
2. Press **F12** → **Console** tab
3. Click extension icon → "Auto-Fill Current Page"
4. Look for error messages (red text)

**Common Errors:**

#### Error: "Receiving end does not exist"
**Cause:** Content script not loaded  
**Fix:** 
1. Reload extension at `chrome://extensions/`
2. Refresh the job page
3. Try again

#### Error: "Please set up your profile first"
**Cause:** Profile is empty  
**Fix:** Fill out your profile (see Step 4)

#### Error: "Please navigate to LinkedIn or Naukri job page"
**Cause:** Not on a supported job site  
**Fix:** Go to linkedin.com/jobs or naukri.com

### Step 7: Check Extension Popup Console

Sometimes the issue is in the popup itself:

1. **Right-click** the extension icon
2. Select **"Inspect popup"**
3. Console will open
4. Click "Auto-Fill Current Page"
5. Look for logs/errors

### Step 8: Manually Inject Script (Advanced)

If content script won't load automatically:

1. Open job page
2. Press F12 → Console
3. Paste this code:
```javascript
// Test if script is loaded
console.log('Testing script injection...');

// Send test message
chrome.runtime.sendMessage({ action: 'getUserProfile' }, (response) => {
    console.log('Profile:', response);
});
```

**If you see an error about chrome.runtime:**
- The content script isn't injected
- Try the nuclear option (Step 9)

### Step 9: Nuclear Option - Complete Reset

1. **Remove the extension:**
   - Go to `chrome://extensions/`
   - Click **Remove** on JobApply Assistant

2. **Close all Chrome windows**

3. **Reopen Chrome**

4. **Reload the extension:**
   - Go to `chrome://extensions/`
   - Enable **Developer mode**
   - Click **Load unpacked**
   - Select the JobApplyAssistant folder

5. **Test on a fresh job page:**
   - Open new tab
   - Go to a LinkedIn job
   - Try auto-fill

---

## Common Issues & Solutions

### Issue: Extension Icon Not Showing
**Solution:** Pin the extension
1. Click the puzzle piece icon 🧩 in Chrome toolbar
2. Find JobApply Assistant
3. Click the pin icon 📌

### Issue: Settings/Profile Page Won't Open
**Solution:** Check file paths
1. Make sure all files are in correct folders
2. Verify manifest.json paths are correct

### Issue: AI Cover Letters Not Generating
**Solution:** Check AI setup
1. Go to Settings
2. Verify API key is entered
3. Click "Test API Key"
4. Make sure "Enable AI" is ON

### Issue: Back Button Not Working
**Solution:** Already fixed!
1. Reload the extension
2. Should navigate back to popup

### Issue: Icons Missing
**Solution:** Already fixed!
- Icons are now included in the icons folder

---

## Debug Mode

Want to see what's happening? Enable verbose logging:

### For Popup:
1. Right-click extension icon → Inspect popup
2. Console tab shows all popup logs

### For Content Scripts:
1. Open job page
2. F12 → Console tab
3. Shows content script logs

### For Background Script:
1. Go to `chrome://extensions/`
2. Find JobApply Assistant
3. Click "service worker" link
4. Console shows background logs

---

## Still Not Working?

### Quick Checklist:
```
□ Extension loaded and enabled
□ Extension reloaded (click refresh icon)
□ Job page refreshed
□ Profile filled out (name, email, phone, skills)
□ On correct page (LinkedIn job or Naukri application)
□ Console shows "script loaded" message
□ No red errors in console
□ Chrome version up to date
```

### Get More Help:

1. **Check console logs** and note any errors
2. **Take screenshots** of:
   - The job page URL
   - The console (F12)
   - Extension popup
3. **Open an issue** on GitHub with details

---

## Testing the Extension

### Test Checklist:

#### ✅ Basic Functionality
```
□ Extension loads without errors
□ Popup opens when clicking icon
□ Settings page opens
□ Profile page opens
□ Applications page opens
□ Back buttons work
```

#### ✅ Profile Management
```
□ Can save profile data
□ Profile data persists
□ Can edit and update profile
```

#### ✅ LinkedIn Auto-Fill
```
□ Script loads on LinkedIn jobs
□ Console shows "LinkedIn script loaded"
□ "Auto-Fill Current Page" button works
□ Form fields get filled
□ No console errors
```

#### ✅ Naukri Auto-Fill
```
□ Script loads on Naukri
□ Console shows "Naukri script loaded"
□ "Auto-Fill Current Page" button works
□ Form fields get filled
□ No console errors
```

#### ✅ AI Features (Optional)
```
□ Can enter API key
□ API key test works
□ Cover letter generation works
□ Fallback template works if AI disabled
```

---

## Performance Issues

### Extension Feels Slow?

**Check:**
1. How many extensions do you have?
   - Too many extensions slow down Chrome
   - Disable ones you don't need

2. Chrome version up to date?
   - Go to `chrome://settings/help`
   - Update if available

3. Too many tabs open?
   - Close unused tabs
   - Restart Chrome

---

## Privacy & Security

### Is the extension safe?

✅ **Yes!** Here's why:
- Open source - inspect the code
- No external servers - all local
- No tracking or analytics
- API key stored locally only
- You control all data

### What data is stored?

**Locally in Chrome:**
- Your profile information
- Application history
- Extension settings
- API key (if configured)

**Nothing is sent anywhere** except:
- API key → Anthropic (only when generating cover letters)
- Job data → Anthropic (only when generating cover letters)

---

## Advanced Troubleshooting

### Content Script Not Injecting?

**Check manifest.json:**
```json
"content_scripts": [
    {
      "matches": ["*://*.linkedin.com/*"],
      "js": ["src/linkedin-autofill.js"],
      "run_at": "document_idle"
    }
]
```

**Make sure:**
- File path is correct
- File exists
- No syntax errors in the file

### Messages Not Sending?

**Test message passing:**
```javascript
// In popup console:
chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    chrome.tabs.sendMessage(tabs[0].id, {action: 'autoFill'}, function(response) {
        console.log('Response:', response);
    });
});
```

---

## Contact & Support

- 📖 Check documentation files
- 🐛 Console logs (F12)
- 💬 GitHub issues
- 📧 Email for security issues

---

**Most issues are solved by:**
1. Reloading the extension
2. Refreshing the page
3. Filling out your profile

**Try those first!** 🚀
