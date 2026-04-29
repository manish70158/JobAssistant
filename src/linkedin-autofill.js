// LinkedIn Auto-fill Content Script

console.log('JobApply Assistant: LinkedIn script loaded');

// Listen for messages from popup/background
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('LinkedIn script received message:', message);

    if (message.action === 'autoFill') {
        autoFillLinkedInForm();
        sendResponse({ success: true, message: 'Auto-fill started' });
        return true; // Keep channel open for async response
    }
});

// Check if auto-fill is enabled on page load
chrome.runtime.sendMessage({ action: 'getSettings' }, (settings) => {
    if (settings.autoFillEnabled && isJobApplicationPage()) {
        setTimeout(() => autoFillLinkedInForm(), 2000);
    }
});

// Check if current page is a job application
function isJobApplicationPage() {
    return window.location.href.includes('/jobs/') ||
           document.querySelector('form[data-job-id]') !== null;
}

// Main auto-fill function
async function autoFillLinkedInForm() {
    try {
        showNotification('Starting auto-fill...', 'info');

        // Get user profile from background
        const userProfile = await new Promise((resolve) => {
            chrome.runtime.sendMessage({ action: 'getUserProfile' }, resolve);
        });

        if (!userProfile.name) {
            showNotification('Please set up your profile first', 'error');
            return;
        }

        // Fill basic fields
        await fillBasicFields(userProfile);

        // Handle LinkedIn Easy Apply specific fields
        await fillEasyApplyFields(userProfile);

        // Extract job info and save
        const jobInfo = extractJobInfo();
        if (jobInfo) {
            await saveApplication(jobInfo);
        }

        showNotification('Auto-fill completed!', 'success');
    } catch (error) {
        console.error('Auto-fill error:', error);
        showNotification('Auto-fill failed. Please fill manually.', 'error');
    }
}

// Fill basic form fields
async function fillBasicFields(userProfile) {
    const fieldMap = {
        // Name fields
        'name': userProfile.name,
        'firstName': userProfile.firstName || userProfile.name.split(' ')[0],
        'lastName': userProfile.lastName || userProfile.name.split(' ').slice(1).join(' '),

        // Contact fields
        'email': userProfile.email,
        'phone': userProfile.phone,
        'phoneNumber': userProfile.phone,
        'mobile': userProfile.phone,

        // Location
        'city': userProfile.city,
        'location': userProfile.location,

        // Professional
        'linkedin': userProfile.linkedinUrl,
        'website': userProfile.website,
        'portfolio': userProfile.portfolio
    };

    // Find and fill input fields
    for (const [fieldName, value] of Object.entries(fieldMap)) {
        if (!value) continue;

        const selectors = [
            `input[name*="${fieldName}" i]`,
            `input[id*="${fieldName}" i]`,
            `input[placeholder*="${fieldName}" i]`,
            `input[aria-label*="${fieldName}" i]`
        ];

        for (const selector of selectors) {
            const inputs = document.querySelectorAll(selector);
            inputs.forEach(input => {
                if (input.value === '') {
                    setInputValue(input, value);
                }
            });
        }
    }
}

// Fill LinkedIn Easy Apply specific fields
async function fillEasyApplyFields(userProfile) {
    // Wait for Easy Apply modal
    await waitForElement('.jobs-easy-apply-modal');

    // Handle radio buttons for common questions
    const radioGroups = document.querySelectorAll('.jobs-easy-apply-form-section__grouping');

    radioGroups.forEach(group => {
        const question = group.querySelector('label')?.textContent.toLowerCase() || '';

        // Answer common yes/no questions
        if (question.includes('authorized to work')) {
            selectRadio(group, userProfile.workAuthorization || 'yes');
        }
        if (question.includes('require sponsorship')) {
            selectRadio(group, userProfile.requiresSponsorship || 'no');
        }
        if (question.includes('years of experience')) {
            const yearsInput = group.querySelector('input[type="text"]');
            if (yearsInput) {
                setInputValue(yearsInput, userProfile.yearsOfExperience || '3');
            }
        }
    });

    // Fill textareas (cover letter, additional info)
    const textareas = document.querySelectorAll('textarea');
    const settings = await new Promise((resolve) => {
        chrome.runtime.sendMessage({ action: 'getSettings' }, resolve);
    });

    if (settings.aiEnabled && textareas.length > 0) {
        const jobInfo = extractJobInfo();
        if (jobInfo) {
            const coverLetter = await generateCoverLetter(jobInfo, userProfile);
            textareas[0].value = coverLetter;
            textareas[0].dispatchEvent(new Event('input', { bubbles: true }));
        }
    }
}

// Set input value with proper event triggering
function setInputValue(input, value) {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.dispatchEvent(new Event('blur', { bubbles: true }));
}

// Select radio button
function selectRadio(group, value) {
    const radios = group.querySelectorAll('input[type="radio"]');
    radios.forEach(radio => {
        const label = radio.parentElement.textContent.toLowerCase();
        if (label.includes(value.toLowerCase())) {
            radio.click();
        }
    });
}

// Wait for element to appear
function waitForElement(selector, timeout = 5000) {
    return new Promise((resolve, reject) => {
        if (document.querySelector(selector)) {
            return resolve(document.querySelector(selector));
        }

        const observer = new MutationObserver(() => {
            if (document.querySelector(selector)) {
                observer.disconnect();
                resolve(document.querySelector(selector));
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        setTimeout(() => {
            observer.disconnect();
            reject(new Error('Element not found'));
        }, timeout);
    });
}

// Extract job information from page
function extractJobInfo() {
    try {
        const jobTitle = document.querySelector('.job-details-jobs-unified-top-card__job-title')?.textContent.trim() ||
                        document.querySelector('.jobs-unified-top-card__job-title')?.textContent.trim();

        const company = document.querySelector('.job-details-jobs-unified-top-card__company-name')?.textContent.trim() ||
                       document.querySelector('.jobs-unified-top-card__company-name')?.textContent.trim();

        const location = document.querySelector('.job-details-jobs-unified-top-card__bullet')?.textContent.trim() ||
                        document.querySelector('.jobs-unified-top-card__bullet')?.textContent.trim();

        const description = document.querySelector('.jobs-description__content')?.textContent.trim();

        return {
            jobTitle,
            company,
            location,
            description,
            url: window.location.href,
            platform: 'LinkedIn'
        };
    } catch (error) {
        console.error('Failed to extract job info:', error);
        return null;
    }
}

// Generate cover letter using AI
async function generateCoverLetter(jobInfo, userProfile) {
    return new Promise((resolve) => {
        chrome.runtime.sendMessage({
            action: 'generateCoverLetter',
            data: { ...jobInfo, userProfile }
        }, (response) => {
            resolve(response.coverLetter);
        });
    });
}

// Save application
async function saveApplication(jobInfo) {
    return new Promise((resolve) => {
        chrome.runtime.sendMessage({
            action: 'saveApplication',
            data: jobInfo
        }, resolve);
    });
}

// Show notification on page
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = 'jobapply-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-family: system-ui;
        font-size: 14px;
        z-index: 999999;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);
