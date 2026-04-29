// Background service worker for JobApply Assistant

// Initialize extension on install
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        // Set default settings
        chrome.storage.sync.set({
            autoFillEnabled: true,
            aiEnabled: false
        });

        // Initialize application storage
        chrome.storage.local.set({
            applications: [],
            userProfile: {}
        });

        // Open welcome page
        chrome.tabs.create({ url: 'ui/profile.html' });
    }
});

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'getUserProfile') {
        getUserProfile().then(sendResponse);
        return true;
    }

    if (message.action === 'saveApplication') {
        saveApplication(message.data).then(sendResponse);
        return true;
    }

    if (message.action === 'generateCoverLetter') {
        generateCoverLetter(message.data).then(sendResponse);
        return true;
    }

    if (message.action === 'getSettings') {
        getSettings().then(sendResponse);
        return true;
    }
});

// Get user profile from storage
async function getUserProfile() {
    const data = await chrome.storage.local.get(['userProfile']);
    return data.userProfile || {};
}

// Save application to storage
async function saveApplication(applicationData) {
    const data = await chrome.storage.local.get(['applications']);
    const applications = data.applications || [];

    const newApplication = {
        id: Date.now(),
        date: Date.now(),
        ...applicationData
    };

    applications.push(newApplication);
    await chrome.storage.local.set({ applications });

    // Show notification
    chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon48.png',
        title: 'Application Saved',
        message: `Application for ${applicationData.jobTitle} at ${applicationData.company} has been tracked.`
    });

    return { success: true, application: newApplication };
}

// Generate cover letter using Claude AI
async function generateCoverLetter(data) {
    const { jobTitle, company, jobDescription, userProfile } = data;

    // Get Claude API settings
    const settings = await chrome.storage.sync.get(['claudeApiKey', 'aiEnabled']);

    // If AI is not enabled or no API key, use template
    if (!settings.aiEnabled || !settings.claudeApiKey) {
        return generateTemplateCoverLetter(jobTitle, company, jobDescription, userProfile);
    }

    try {
        const prompt = buildCoverLetterPrompt(jobTitle, company, jobDescription, userProfile);

        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': settings.claudeApiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-6',
                max_tokens: 1024,
                messages: [{
                    role: 'user',
                    content: prompt
                }]
            })
        });

        if (!response.ok) {
            console.error('Claude API error:', response.status);
            return generateTemplateCoverLetter(jobTitle, company, jobDescription, userProfile);
        }

        const result = await response.json();
        const coverLetter = result.content[0].text;

        return { success: true, coverLetter, aiGenerated: true };
    } catch (error) {
        console.error('Error generating AI cover letter:', error);
        return generateTemplateCoverLetter(jobTitle, company, jobDescription, userProfile);
    }
}

// Build prompt for Claude
function buildCoverLetterPrompt(jobTitle, company, jobDescription, userProfile) {
    return `You are a professional career advisor. Write a compelling, personalized cover letter for the following job application.

Job Details:
- Position: ${jobTitle}
- Company: ${company}
- Job Description: ${jobDescription || 'Not provided'}

Candidate Profile:
- Name: ${userProfile.name || 'Candidate'}
- Email: ${userProfile.email || ''}
- Experience: ${userProfile.experience || 'Not specified'} years
- Skills: ${userProfile.skills || 'Not specified'}
- Location: ${userProfile.location || 'Not specified'}
- Education: ${userProfile.education || 'Not specified'}
- Current Role: ${userProfile.currentRole || 'Not specified'}

Instructions:
1. Write a professional, engaging cover letter (250-350 words)
2. Highlight relevant skills and experience that match the job requirements
3. Show genuine enthusiasm for the role and company
4. Use a professional but personable tone
5. Include specific examples where possible
6. End with a strong call to action
7. Do not include placeholders like [Company Name] - use the actual details provided
8. Format it as a proper business letter

Generate only the cover letter text, no additional commentary.`;
}

// Fallback template cover letter
function generateTemplateCoverLetter(jobTitle, company, jobDescription, userProfile) {
    const coverLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle} position at ${company}.

With ${userProfile.experience || 'relevant'} years of experience in ${userProfile.currentRole || 'the field'}, I believe I would be a valuable addition to your team. My skills in ${userProfile.skills || 'key areas'} align well with the requirements outlined in your job posting.

I am particularly excited about the opportunity to contribute to ${company}'s mission and would welcome the chance to discuss how my experience and skills can benefit your organization.

Thank you for considering my application. I look forward to the opportunity to discuss this position further.

Best regards,
${userProfile.name || 'Your Name'}`;

    return { success: true, coverLetter, aiGenerated: false };
}

// Get settings
async function getSettings() {
    const settings = await chrome.storage.sync.get(['autoFillEnabled', 'aiEnabled']);
    return settings;
}

// Context menu integration (right-click on job listings)
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: 'autoFillJob',
        title: 'Auto-fill this job application',
        contexts: ['page'],
        documentUrlPatterns: [
            '*://*.linkedin.com/*',
            '*://www.naukri.com/*'
        ]
    });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === 'autoFillJob') {
        chrome.tabs.sendMessage(tab.id, { action: 'autoFill' });
    }
});
