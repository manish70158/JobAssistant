# 🔒 Security & Privacy

## Data Protection

### What We Store Locally

All data is stored **locally in your browser** using Chrome's storage API:

- ✅ Your profile information (name, email, skills, etc.)
- ✅ Application history and tracking data
- ✅ Extension settings and preferences
- ✅ Claude API key (if configured)

**Nothing is sent to our servers** - because we don't have any servers!

### API Key Security

When you configure Claude API integration:

1. **Stored locally** in Chrome's sync storage
2. **Encrypted by Chrome** automatically
3. **Never shared** with anyone except Anthropic's API
4. **Transmitted securely** over HTTPS only
5. **You control it** - can view/delete anytime

### What Gets Sent to Claude API

Only when generating a cover letter:
- Job title and company name
- Job description (if available)
- Your profile information

**Important:** Claude API processes your request and does NOT:
- Store your data permanently (per Anthropic's policy for API)
- Share it with third parties
- Use it to train models (as of their latest policy)

See Anthropic's privacy policy: https://www.anthropic.com/legal/privacy

### What We NEVER Access

❌ Browsing history outside job sites  
❌ Passwords or login credentials  
❌ Financial information  
❌ Personal files on your computer  
❌ Data from other extensions  
❌ Your social media content  

### Permissions Explained

The extension requests these Chrome permissions:

| Permission | Why We Need It |
|------------|----------------|
| `storage` | Save your profile and settings locally |
| `activeTab` | Auto-fill forms on current job page only |
| `notifications` | Show confirmation when applications are saved |
| `host permissions` | Access LinkedIn and Naukri pages to auto-fill |

**We only request what we absolutely need!**

## Best Practices

### Protecting Your API Key

1. **Never share your API key** publicly or in screenshots
2. **Rotate keys regularly** at console.anthropic.com
3. **Use separate keys** for different applications
4. **Revoke immediately** if compromised
5. **Monitor usage** to detect unauthorized use

### Safe Usage

1. **Review AI-generated content** before submitting
2. **Don't include sensitive info** in your profile that you wouldn't put on a resume
3. **Use strong passwords** for your Anthropic account
4. **Enable 2FA** on your Anthropic account if available
5. **Keep Chrome updated** for latest security patches

### Job Site Credentials

⚠️ **Important:** This extension does NOT:
- Store LinkedIn/Naukri passwords
- Auto-login to job sites
- Access your job site account data

You remain fully in control of your job site accounts.

## Reporting Security Issues

Found a security vulnerability? Please report responsibly:

1. **DO NOT** open a public GitHub issue
2. **Email** the maintainer directly (see README for contact)
3. **Include** steps to reproduce
4. **Wait** for acknowledgment before public disclosure

We take security seriously and will respond promptly.

## Data Deletion

### Remove Your Data

To delete all extension data:

1. **Right-click** the extension icon
2. **Select** "Remove from Chrome"
3. **Or** go to `chrome://extensions/` and click "Remove"

This deletes:
- ✅ All profile information
- ✅ Application history
- ✅ Settings and API keys
- ✅ Everything stored by the extension

### Revoke API Access

To revoke Claude API access:

1. Go to https://console.anthropic.com/
2. Navigate to "API Keys"
3. Find your JobApply Assistant key
4. Click "Delete" or "Revoke"

## Third-Party Services

### Claude API by Anthropic

- **Service:** AI text generation
- **Data sent:** Job info + your profile (only when generating cover letter)
- **Privacy:** https://www.anthropic.com/legal/privacy
- **Terms:** https://www.anthropic.com/legal/terms

### No Other Services

This extension does NOT use:
- ❌ Analytics or tracking
- ❌ Advertising networks
- ❌ Social media pixels
- ❌ Third-party databases
- ❌ External logging services

## Compliance

### GDPR Compliance

As an open-source, local-first extension:
- ✅ No data collection by default
- ✅ User controls all data
- ✅ Right to deletion (uninstall)
- ✅ Data portability (export feature)
- ✅ No cookies or tracking

### CCPA Compliance

- ✅ No sale of personal information
- ✅ No data sharing with third parties (except Anthropic API with your consent)
- ✅ Transparent data practices
- ✅ User control over data

## Open Source

This extension is **100% open source**:

- 📖 View the code on GitHub
- 🔍 Inspect what it does
- 🛠️ Modify it for your needs
- 🤝 Contribute improvements

**Transparency = Trust**

## Updates & Maintenance

### Security Updates

- We monitor dependencies for vulnerabilities
- Critical security patches released ASAP
- Update notifications via Chrome Web Store

### Staying Secure

1. **Keep the extension updated** (auto-updates enabled by default)
2. **Review permissions** before updating
3. **Check changelogs** for security fixes
4. **Report issues** if you spot something suspicious

## License

This project is licensed under MIT License - see LICENSE file.

**Free software, free to use, inspect, and modify.**

---

## Summary

✅ **Your data stays on your device**  
✅ **API key encrypted by Chrome**  
✅ **No tracking or analytics**  
✅ **Open source and transparent**  
✅ **You're in control**

Questions? Check the [FAQ](README.md) or open an issue on GitHub.

**Stay safe and happy job hunting! 🔒**
