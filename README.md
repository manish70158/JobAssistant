# JobApply Assistant

A **free and open-source** Chrome extension that automates job applications on LinkedIn and Naukri.com with AI-powered features.

## 🚀 Features

- ✅ **Auto-fill job applications** on LinkedIn and Naukri
- ✅ **AI-powered cover letters** (customizable with your own API keys)
- ✅ **Application tracking** - Keep track of all your applications
- ✅ **Export to CSV** - Download your application history
- ✅ **No licensing required** - Completely free to use
- ✅ **Privacy-focused** - All data stored locally on your device
- ✅ **Modern UI** - Beautiful, intuitive interface

## 📦 Installation

### Step 1: Download the Extension

1. Download this repository as a ZIP file or clone it:
   ```bash
   git clone https://github.com/yourusername/jobapply-assistant.git
   ```

2. Extract the ZIP file to a folder on your computer

### Step 2: Load into Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in the top right)
3. Click **Load unpacked**
4. Select the `JobApplyAssistant` folder
5. The extension icon should now appear in your toolbar

### Step 3: Set Up Your Profile

1. Click the extension icon
2. Click **"Edit Profile Info"**
3. Fill in your details (name, email, experience, skills, etc.)
4. Click **"Save Profile"**

## 🎯 How to Use

### Automatic Mode

1. Enable **"Auto-fill on page load"** in the extension popup
2. Visit a job posting on LinkedIn or Naukri
3. The extension will automatically fill the application form
4. Review the filled information and submit

### Manual Mode

1. Open a job application page on LinkedIn or Naukri
2. Click the extension icon
3. Click **"Auto-Fill Current Page"**
4. Review and submit

### View Your Applications

1. Click the extension icon
2. Click **"View Applications"**
3. See all your tracked applications
4. Export to CSV if needed

## 🤖 AI Cover Letters (Optional)

The extension includes a basic cover letter generator. To use advanced AI:

1. Get a free API key from:
   - [Hugging Face](https://huggingface.co/inference-api) (Free tier available)
   - [OpenAI](https://platform.openai.com/) (Free credits for new users)

2. Add your API key to the extension (feature can be added in `src/background.js`)

## 🛠️ Customization

### Modify Auto-fill Logic

Edit these files to customize auto-fill behavior:
- `src/linkedin-autofill.js` - LinkedIn auto-fill logic
- `src/naukri-autofill.js` - Naukri auto-fill logic

### Change Styling

Edit `ui/popup.css` to customize the extension's appearance

### Add More Job Boards

1. Add the site's URL to `manifest.json` under `host_permissions`
2. Create a new content script (e.g., `src/indeed-autofill.js`)
3. Add it to `manifest.json` under `content_scripts`

## 📊 Features Comparison

| Feature | JobApply Assistant | Paid Alternatives |
|---------|-------------------|-------------------|
| Auto-fill | ✅ Free | 💰 $20-50/month |
| Application Tracking | ✅ Free | 💰 $10-30/month |
| AI Cover Letters | ✅ Free (BYOK*) | 💰 $30-100/month |
| Export Data | ✅ Free | 💰 Often limited |
| Privacy | ✅ 100% Local | ❌ Cloud-stored |
| Open Source | ✅ Yes | ❌ No |

*BYOK = Bring Your Own Key (free API keys available)

## 🔒 Privacy

- **All data is stored locally** on your device using Chrome's storage API
- **No data is sent to external servers** (except when using AI features with your own API keys)
- **No tracking or analytics**
- **No account required**

## 🐛 Troubleshooting

### Extension not auto-filling

1. Make sure you've filled out your profile
2. Check if "Auto-fill on page load" is enabled
3. Try refreshing the page
4. Some fields may need manual review

### Can't see the extension icon

1. Go to `chrome://extensions/`
2. Make sure the extension is enabled
3. Pin the extension to your toolbar

### Auto-fill not working on specific sites

Some sites may have updated their form structure. You can:
1. Report an issue on GitHub
2. Manually modify the content script
3. Use manual mode as a fallback

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📝 License

This project is **completely free and open-source**. Use it however you like!

## ⚠️ Disclaimer

This tool is designed to help you efficiently apply to jobs. Always:
- Review auto-filled information before submitting
- Ensure information is accurate
- Follow the terms of service of job boards
- Be responsible with automation

## 🙏 Credits

Built with ❤️ for job seekers everywhere.

---

**Happy Job Hunting! 🎯**

For support or questions, open an issue on GitHub.
