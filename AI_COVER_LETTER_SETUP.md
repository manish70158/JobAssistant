# 🤖 AI Cover Letter Setup Guide

## Overview

Your JobApply Assistant now supports **AI-powered cover letter generation** using Claude API by Anthropic! This feature creates personalized, professional cover letters tailored to each job application.

---

## 🚀 Quick Setup (5 minutes)

### Step 1: Get Your Claude API Key

1. **Visit Anthropic Console:**
   - Go to [console.anthropic.com](https://console.anthropic.com/)
   - Sign up for a free account (if you don't have one)

2. **Create an API Key:**
   - Log in to your account
   - Navigate to **"API Keys"** in the left sidebar
   - Click **"Create Key"**
   - Give it a name (e.g., "JobApply Assistant")
   - Copy the API key (starts with `sk-ant-api03-...`)
   - ⚠️ **Important:** Save this key somewhere safe - you won't be able to see it again!

3. **Check Pricing:**
   - Anthropic offers $5 in free credits for new accounts
   - Claude Sonnet 4.6 (recommended): ~$3 per 1M input tokens, ~$15 per 1M output tokens
   - Each cover letter costs approximately $0.01-0.03
   - Free credits = ~150-500 AI-generated cover letters!

### Step 2: Configure the Extension

1. **Open Extension Settings:**
   - Click the JobApply Assistant icon in Chrome
   - Click **"Configure AI & Settings"** button
   - Or directly open: `chrome-extension://[your-extension-id]/ui/settings.html`

2. **Enter Your API Key:**
   - Paste your Claude API key in the **"Claude API Key"** field
   - Click **"Test API Key"** to verify it works
   - You should see: ✅ "Success! Your Claude API key is working correctly."

3. **Enable AI Features:**
   - Toggle **"Enable AI Cover Letters"** to ON
   - Select your preferred model:
     - **Claude Sonnet 4.6** (Recommended) - Best balance
     - **Claude Opus 4.7** - Most creative, slower
     - **Claude Haiku 4.5** - Fastest, more concise
   - Click **"Save Settings"**

### Step 3: Test It Out!

1. Go to any LinkedIn "Easy Apply" job
2. Fill out your profile if you haven't already
3. The extension will automatically generate a tailored cover letter
4. Review and customize as needed
5. Apply! 🎉

---

## 🎯 How It Works

### What Claude Does

When you apply for a job, Claude AI:

1. **Analyzes** the job description and requirements
2. **Matches** your skills and experience to the role
3. **Generates** a personalized 250-350 word cover letter
4. **Highlights** relevant achievements and qualifications
5. **Maintains** professional tone and proper formatting

### Information Used

The AI uses:
- ✅ Job title and company name
- ✅ Job description (if available)
- ✅ Your profile information:
  - Name and contact details
  - Years of experience
  - Skills and expertise
  - Education
  - Current role
  - Location

### Example Output

```
Dear Hiring Manager,

I am writing to express my strong interest in the Senior Software Engineer 
position at TechCorp. With 5 years of experience in full-stack development 
and a proven track record of building scalable web applications, I am 
confident I would be a valuable addition to your engineering team.

My expertise in JavaScript, React, Node.js, and AWS aligns perfectly with 
the requirements outlined in your job posting. At my current role at 
StartupXYZ, I successfully led the development of a microservices 
architecture that improved system performance by 40% and reduced deployment 
time by 60%.

I am particularly excited about TechCorp's mission to revolutionize the 
e-commerce space through innovative technology solutions. Your commitment 
to engineering excellence and continuous learning resonates deeply with my 
own professional values.

I would welcome the opportunity to discuss how my experience in building 
high-performance web applications can contribute to TechCorp's continued 
success. Thank you for considering my application.

Best regards,
John Doe
```

---

## ⚙️ Configuration Options

### Models Comparison

| Model | Speed | Quality | Cost | Best For |
|-------|-------|---------|------|----------|
| **Claude Sonnet 4.6** | Fast | High | Low | Most users (recommended) |
| **Claude Opus 4.7** | Slower | Highest | Higher | Critical applications |
| **Claude Haiku 4.5** | Fastest | Good | Lowest | Bulk applications |

### Settings Overview

**AI Features:**
- `Enable AI Cover Letters` - Turn AI generation on/off
- `Claude API Key` - Your Anthropic API key
- `Claude Model` - Which AI model to use

**Auto-fill Preferences:**
- `Enable Auto-Fill` - Master toggle for auto-filling
- `Auto-fill on Page Load` - Start automatically
- `Save Applications Automatically` - Track your applications

---

## 💰 Cost & Usage

### Pricing Breakdown

- **Free Credits:** $5 (usually included for new accounts)
- **Per Cover Letter:** ~$0.01-0.03
- **Free Credits = ~150-500 cover letters**

### Usage Tips

1. **Use Sonnet 4.6** for best cost/quality balance
2. **Fill out your profile completely** for better results
3. **Review and edit** generated letters before submitting
4. **Monitor your usage** at [console.anthropic.com](https://console.anthropic.com/)

### When You Run Out

When free credits expire:
- Add payment method at console.anthropic.com
- Pay-as-you-go: only pay for what you use
- Can disable AI and use template cover letters instead

---

## 🔒 Security & Privacy

### Your Data is Safe

✅ **API key stored locally** in your browser (Chrome sync storage)  
✅ **Never shared** with anyone except Anthropic's API  
✅ **Encrypted in transit** using HTTPS  
✅ **No tracking** - we don't collect your data  
✅ **Open source** - inspect the code yourself  

### What Gets Sent to Claude API

Only sent when generating a cover letter:
- Job title and company name
- Job description
- Your profile information (that you entered)

**Never sent:**
- Your browsing history
- Personal files
- Passwords or credentials
- Anything outside job application context

---

## 🛠️ Troubleshooting

### API Key Not Working

**Problem:** "Invalid API key" error

**Solutions:**
1. Verify key starts with `sk-ant-`
2. Check for extra spaces when pasting
3. Ensure key wasn't revoked at console.anthropic.com
4. Create a new key if needed

### Cover Letters Not Generating

**Problem:** Template letter instead of AI letter

**Solutions:**
1. Check "Enable AI Cover Letters" is toggled ON
2. Verify API key is entered and tested
3. Check browser console (F12) for errors
4. Ensure you have remaining API credits

### "Rate Limit" Error

**Problem:** Too many requests

**Solutions:**
1. Wait 1-2 minutes before trying again
2. Anthropic has rate limits for API usage
3. Free tier: 50 requests/minute
4. Upgrade plan if needed for higher limits

### Poor Quality Letters

**Problem:** Generated letter doesn't match job

**Solutions:**
1. **Fill out your profile completely** - more info = better results
2. Copy/paste full job description when possible
3. Try Claude Opus 4.7 for more creative output
4. Edit the generated letter to add specifics

---

## 📊 Advanced Configuration

### Custom Prompts (For Developers)

Want to customize how letters are generated?

Edit `src/background.js`, function `buildCoverLetterPrompt()`:

```javascript
function buildCoverLetterPrompt(jobTitle, company, jobDescription, userProfile) {
    return `You are a professional career advisor. Write a compelling cover letter...
    
    // Add your custom instructions here
    - Use a more casual tone
    - Focus on technical skills
    - Keep it under 200 words
    - etc.
    `;
}
```

### Using Different AI Providers

The code is designed for Claude API, but you can adapt it for:
- OpenAI GPT-4
- Google Gemini
- Hugging Face models
- Local LLMs (Ollama, LM Studio)

See `src/background.js` → `generateCoverLetter()` function.

---

## 🎓 Tips for Best Results

### 1. Complete Your Profile Thoroughly

The more info you provide, the better the AI can personalize:
- ✅ Full name, email, phone
- ✅ Years of experience
- ✅ Detailed skills (not just "JavaScript" - add "React, Node.js, Express, MongoDB")
- ✅ Education and certifications
- ✅ Current role and responsibilities

### 2. Copy Job Descriptions

When applying, if possible:
- Copy the full job description
- The AI will analyze requirements and match your skills
- More context = more tailored letter

### 3. Review & Personalize

Always review AI-generated content:
- ✅ Check company name is correct
- ✅ Verify skills mentioned match the job
- ✅ Add personal anecdotes or specific examples
- ✅ Adjust tone if needed

### 4. Save Favorites

If Claude generates an excellent letter:
- Save it as a template
- Reuse structure for similar roles
- Modify specific details per application

---

## 🆘 Support & Help

### Getting Help

1. **Check this guide** - most questions answered here
2. **Browser Console** - Press F12 to see error messages
3. **Anthropic Docs** - [docs.anthropic.com](https://docs.anthropic.com/)
4. **GitHub Issues** - Report bugs or request features

### Feedback & Improvements

Have suggestions? Found a bug?
- Open an issue on GitHub
- Contribute code improvements
- Share your experience

---

## 📈 Feature Roadmap

Coming soon:
- [ ] Multiple cover letter styles (formal, casual, creative)
- [ ] Save and reuse cover letter templates
- [ ] A/B testing different AI-generated versions
- [ ] Integration with more job boards
- [ ] Resume analysis and improvement suggestions
- [ ] Interview question preparation using AI

---

## ✨ Success Stories

> "I applied to 50 jobs with AI-generated cover letters and got 12 interviews! The personalization really made a difference." - *Anonymous User*

> "Saved me hours of writing. Each letter felt custom-tailored to the role." - *Developer, Silicon Valley*

---

## 📝 Quick Reference

| Action | How To |
|--------|--------|
| Get API Key | [console.anthropic.com](https://console.anthropic.com/) → API Keys → Create Key |
| Configure Extension | Click extension icon → "Configure AI & Settings" |
| Test API Key | Settings page → "Test API Key" button |
| Generate Cover Letter | Apply to job with AI enabled → Automatic |
| Check Usage | [console.anthropic.com](https://console.anthropic.com/) → Usage Dashboard |
| Disable AI | Settings → Toggle "Enable AI Cover Letters" OFF |

---

**Happy Job Hunting! 🎯**

With Claude AI, you're equipped with a personal career advisor that never sleeps. Apply to more jobs, faster, with better quality applications.

Good luck! 🚀
